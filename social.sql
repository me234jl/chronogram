create or replace function public.can_see_post(p uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.posts x
    where x.id = p
      and (x.user_id = auth.uid() or public.are_friends(x.user_id))
  );
$$;

create or replace function public.owns_post(p uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.posts x where x.id = p and x.user_id = auth.uid());
$$;

revoke execute on function public.can_see_post(uuid), public.owns_post(uuid) from public, anon;
grant execute on function public.can_see_post(uuid), public.owns_post(uuid) to authenticated;

create table if not exists public.post_views (
  post_id uuid not null references public.posts (id) on delete cascade,
  viewer_id uuid not null references public.profiles (id) on delete cascade,
  seen_at timestamptz not null default now(),
  primary key (post_id, viewer_id)
);

create index if not exists post_views_viewer_idx on public.post_views (viewer_id, seen_at desc);

alter table public.post_views enable row level security;

drop policy if exists "see your views and views of your posts" on public.post_views;
create policy "see your views and views of your posts"
  on public.post_views for select to authenticated
  using (viewer_id = auth.uid() or public.owns_post(post_id));

drop policy if exists "record your own views" on public.post_views;
create policy "record your own views"
  on public.post_views for insert to authenticated
  with check (viewer_id = auth.uid() and public.can_see_post(post_id));

grant select, insert on public.post_views to authenticated;

create or replace function public.can_see_item(i uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.board_items bi
    where bi.id = i and public.is_board_member(bi.board_id)
  );
$$;

create or replace function public.owns_item(i uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.board_items bi
    where bi.id = i and (bi.user_id = auth.uid() or public.is_board_owner(bi.board_id))
  );
$$;

revoke execute on function public.can_see_item(uuid), public.owns_item(uuid) from public, anon;
grant execute on function public.can_see_item(uuid), public.owns_item(uuid) to authenticated;

create table if not exists public.post_replies (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts (id) on delete cascade,
  item_id uuid references public.board_items (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.post_replies add column if not exists item_id uuid references public.board_items (id) on delete cascade;
alter table public.post_replies alter column post_id drop not null;
alter table public.post_replies drop constraint if exists post_replies_body_check;
alter table public.post_replies drop constraint if exists post_replies_body_len;
alter table public.post_replies add constraint post_replies_body_len
  check (char_length(btrim(body)) between 1 and 50) not valid;
alter table public.post_replies drop constraint if exists post_replies_one_target;
alter table public.post_replies add constraint post_replies_one_target
  check ((post_id is not null) <> (item_id is not null));

create index if not exists post_replies_post_idx on public.post_replies (post_id, created_at);
create index if not exists post_replies_item_idx on public.post_replies (item_id, created_at);

alter table public.post_replies enable row level security;

drop policy if exists "see replies on posts you can see" on public.post_replies;
drop policy if exists "see replies you can see" on public.post_replies;
create policy "see replies you can see"
  on public.post_replies for select to authenticated
  using (
    (post_id is not null and public.can_see_post(post_id))
    or (item_id is not null and public.can_see_item(item_id))
  );

drop policy if exists "reply to posts you can see" on public.post_replies;
drop policy if exists "reply where you can see" on public.post_replies;
create policy "reply where you can see"
  on public.post_replies for insert to authenticated
  with check (
    user_id = auth.uid()
    and (
      (post_id is not null and public.can_see_post(post_id))
      or (item_id is not null and public.can_see_item(item_id))
    )
  );

drop policy if exists "delete your reply or replies on your post" on public.post_replies;
drop policy if exists "delete your reply or replies on your own things" on public.post_replies;
create policy "delete your reply or replies on your own things"
  on public.post_replies for delete to authenticated
  using (
    user_id = auth.uid()
    or (post_id is not null and public.owns_post(post_id))
    or (item_id is not null and public.owns_item(item_id))
  );

grant select, insert, delete on public.post_replies to authenticated;

create or replace function public.limit_replies()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.post_replies r
      where r.user_id = new.user_id and r.created_at > now() - interval '1 hour') >= 30 then
    raise exception 'You are replying too quickly. Try again in a little while.';
  end if;
  new.body := btrim(new.body);
  return new;
end;
$$;

drop trigger if exists post_replies_limit on public.post_replies;
create trigger post_replies_limit
  before insert on public.post_replies
  for each row execute function public.limit_replies();

drop trigger if exists post_reactions_notify on public.post_reactions;
drop function if exists public.notify_reaction();
drop table if exists public.post_reactions;
drop index if exists public.notifications_reaction_once;
delete from public.notifications where type = 'reaction';

alter table public.notifications drop constraint if exists notifications_user_id_post_id_type_key;
alter table public.notifications add column if not exists item_id uuid references public.board_items (id) on delete cascade;

create unique index if not exists notifications_mention_once
  on public.notifications (user_id, post_id) where type = 'mention';

alter table public.notifications drop constraint if exists notifications_type_check;
alter table public.notifications add constraint notifications_type_check
  check (type in ('mention', 'invite', 'friend_request', 'friend_accepted', 'reply'));

alter table public.notifications drop constraint if exists notifications_ref_check;
alter table public.notifications add constraint notifications_ref_check check (
  (type = 'mention' and post_id is not null)
  or (type = 'reply' and (post_id is not null or item_id is not null))
  or (type = 'invite' and board_id is not null)
  or type in ('friend_request', 'friend_accepted')
);

create or replace function public.notify_reply()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner uuid;
  board uuid;
begin
  if new.post_id is not null then
    select user_id into owner from public.posts where id = new.post_id;
  else
    select user_id, board_id into owner, board from public.board_items where id = new.item_id;
  end if;
  if owner is null or owner = new.user_id then
    return new;
  end if;
  insert into public.notifications (user_id, actor_id, post_id, item_id, board_id, type)
  values (owner, new.user_id, new.post_id, new.item_id, board, 'reply');
  return new;
end;
$$;

drop trigger if exists post_replies_notify on public.post_replies;
create trigger post_replies_notify
  after insert on public.post_replies
  for each row execute function public.notify_reply();
