create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists bio text;
alter table public.profiles add column if not exists avatar_path text;
alter table public.profiles add column if not exists tz text;

alter table public.profiles drop constraint if exists profiles_username_len;
alter table public.profiles add constraint profiles_username_len
  check (char_length(username) between 1 and 30) not valid;
alter table public.profiles drop constraint if exists profiles_bio_len;
alter table public.profiles add constraint profiles_bio_len
  check (char_length(bio) <= 120) not valid;
alter table public.profiles drop constraint if exists profiles_avatar_path_format;
alter table public.profiles add constraint profiles_avatar_path_format
  check (avatar_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]+$') not valid;

alter table public.profiles enable row level security;

drop policy if exists "profiles readable by members" on public.profiles;
create policy "profiles readable by members"
  on public.profiles for select to authenticated using (true);

drop policy if exists "update your own profile" on public.profiles;
create policy "update your own profile"
  on public.profiles for update to authenticated
  using (id = auth.uid())
  with check (
    id = auth.uid()
    and (avatar_path is null or avatar_path like (auth.uid()::text || '/%'))
  );

create or replace function public.validate_profile_tz()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.tz is not null
     and not exists (select 1 from pg_catalog.pg_timezone_names where name = new.tz) then
    new.tz := 'UTC';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_validate_tz on public.profiles;
create trigger profiles_validate_tz
  before insert or update of tz on public.profiles
  for each row execute function public.validate_profile_tz();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, username, tz)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1)), 30),
    nullif(new.raw_user_meta_data ->> 'tz', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  post_date date not null default ((now() at time zone 'utc')::date),
  kind text not null check (kind in ('spotify', 'youtube', 'image')),
  media_id text,
  image_path text,
  title text check (char_length(title) <= 200),
  cover_url text check (cover_url ~* '^https://[a-z0-9.-]+\.(scdn\.co|spotifycdn\.com)/'),
  caption text check (char_length(caption) <= 140),
  created_at timestamptz not null default now(),
  unique (user_id, post_date),
  constraint posts_media_matches_kind check (
    (kind = 'spotify' and media_id is not null and media_id ~ '^[A-Za-z0-9]{22}$' and image_path is null)
    or (kind = 'youtube' and media_id is not null and media_id ~ '^[A-Za-z0-9_-]{11}$' and image_path is null)
    or (kind = 'image' and media_id is null and image_path is not null
        and image_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]+$')
  )
);

create index if not exists posts_user_date_idx on public.posts (user_id, post_date desc);
create index if not exists posts_date_idx on public.posts (post_date desc);
create index if not exists posts_created_idx on public.posts (created_at desc);

alter table public.posts enable row level security;

drop policy if exists "posts readable by members" on public.posts;
create policy "posts readable by members"
  on public.posts for select to authenticated using (true);

drop policy if exists "pin your own post today" on public.posts;
drop policy if exists "create your own posts" on public.posts;
create policy "create your own posts"
  on public.posts for insert to authenticated
  with check (
    user_id = auth.uid()
    and (image_path is null or image_path like (auth.uid()::text || '/%'))
  );

drop policy if exists "delete your own posts" on public.posts;
create policy "delete your own posts"
  on public.posts for delete to authenticated
  using (user_id = auth.uid());

do $$
begin
  if to_regclass('public.songs') is not null
     and not exists (select 1 from public.posts) then
    execute $mig$
      insert into public.posts (id, user_id, post_date, kind, media_id, title, cover_url, caption, created_at)
      select id, user_id, post_date, 'spotify', spotify_id, title, cover_url, caption, created_at
      from public.songs
      on conflict do nothing
    $mig$;
  end if;
end
$$;

create or replace function public.set_post_date()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  zone text;
begin
  select coalesce(tz, 'UTC') into zone from public.profiles where id = new.user_id;
  new.post_date := (now() at time zone coalesce(zone, 'UTC'))::date;
  return new;
end;
$$;

drop trigger if exists posts_set_date on public.posts;
create trigger posts_set_date
  before insert on public.posts
  for each row execute function public.set_post_date();

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  actor_id uuid not null references public.profiles (id) on delete cascade,
  post_id uuid not null references public.posts (id) on delete cascade,
  type text not null default 'mention' check (type in ('mention')),
  created_at timestamptz not null default now(),
  read_at timestamptz,
  unique (user_id, post_id, type)
);

create index if not exists notifications_user_idx on public.notifications (user_id, created_at desc);

alter table public.notifications enable row level security;

drop policy if exists "read your notifications" on public.notifications;
create policy "read your notifications"
  on public.notifications for select to authenticated using (user_id = auth.uid());

drop policy if exists "mark your notifications read" on public.notifications;
create policy "mark your notifications read"
  on public.notifications for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "clear your notifications" on public.notifications;
create policy "clear your notifications"
  on public.notifications for delete to authenticated using (user_id = auth.uid());

create or replace function public.notify_mentions()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.caption is null or position('@' in new.caption) = 0 then
    return new;
  end if;

  with hits as (
    select p.id, p.username
    from public.profiles p
    where p.id <> new.user_id
      and new.caption ~* (
        '(^|[^[:alnum:]_])@'
        || regexp_replace(p.username, '([.^$*+?(){}|\[\]\\])', '\\\1', 'g')
        || '($|[^[:alnum:]_])'
      )
  )
  insert into public.notifications (user_id, actor_id, post_id, type)
  select h.id, new.user_id, new.id, 'mention'
  from hits h
  where not exists (
    select 1 from hits h2
    where h2.id <> h.id
      and char_length(h2.username) > char_length(h.username)
      and left(lower(h2.username), char_length(h.username)) = lower(h.username)
  )
  on conflict do nothing;

  return new;
end;
$$;

drop trigger if exists posts_notify_mentions on public.posts;
create trigger posts_notify_mentions
  after insert on public.posts
  for each row execute function public.notify_mentions();

do $$
begin
  alter publication supabase_realtime add table public.notifications;
exception
  when duplicate_object then null;
  when undefined_object then null;
end
$$;

create or replace function public.get_streaks()
returns table (user_id uuid, current_streak int, longest_streak int, total_posts int)
language sql
stable
set search_path = ''
as $$
  with days as (
    select p.user_id,
           p.post_date,
           p.post_date - (row_number() over (partition by p.user_id order by p.post_date))::int as grp
    from public.posts p
  ),
  runs as (
    select d.user_id, d.grp, count(*)::int as len, max(d.post_date) as last_day
    from days d
    group by d.user_id, d.grp
  ),
  local_today as (
    select pr.id as user_id,
           (now() at time zone coalesce(pr.tz, 'UTC'))::date as d
    from public.profiles pr
  )
  select t.user_id,
         coalesce(max(r.len) filter (where r.last_day >= t.d - 1), 0)::int as current_streak,
         coalesce(max(r.len), 0)::int as longest_streak,
         coalesce(sum(r.len), 0)::int as total_posts
  from local_today t
  left join runs r on r.user_id = t.user_id
  group by t.user_id, t.d;
$$;

revoke execute on function public.get_streaks() from public, anon;
grant execute on function public.get_streaks() to authenticated;

create table if not exists public.prompts (
  id bigint generated always as identity primary key,
  text text not null unique check (char_length(text) between 3 and 140)
);

alter table public.prompts enable row level security;
drop policy if exists "prompts readable by members" on public.prompts;
create policy "prompts readable by members"
  on public.prompts for select to authenticated using (true);

create table if not exists public.boards (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  description text check (char_length(description) <= 140),
  invite_code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 10),
  created_at timestamptz not null default now()
);

create table if not exists public.board_members (
  board_id uuid not null references public.boards (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (board_id, user_id)
);
create index if not exists board_members_user_idx on public.board_members (user_id);

create table if not exists public.board_items (
  id uuid primary key default gen_random_uuid(),
  board_id uuid not null references public.boards (id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  kind text not null check (kind in ('spotify', 'youtube', 'image')),
  media_id text,
  image_path text,
  title text check (char_length(title) <= 200),
  cover_url text check (cover_url ~* '^https://[a-z0-9.-]+\.(scdn\.co|spotifycdn\.com)/'),
  caption text check (char_length(caption) <= 140),
  created_at timestamptz not null default now(),
  constraint board_items_media_matches_kind check (
    (kind = 'spotify' and media_id is not null and media_id ~ '^[A-Za-z0-9]{22}$' and image_path is null)
    or (kind = 'youtube' and media_id is not null and media_id ~ '^[A-Za-z0-9_-]{11}$' and image_path is null)
    or (kind = 'image' and media_id is null and image_path is not null
        and image_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]+$')
  )
);
create index if not exists board_items_board_idx on public.board_items (board_id, created_at desc);

create table if not exists public.board_invites (
  id uuid primary key default gen_random_uuid(),
  board_id uuid not null references public.boards (id) on delete cascade,
  invitee_id uuid not null references public.profiles (id) on delete cascade,
  inviter_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (board_id, invitee_id)
);

create or replace function public.is_board_member(b uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from public.board_members m where m.board_id = b and m.user_id = auth.uid());
$$;

create or replace function public.is_board_owner(b uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from public.board_members m
                 where m.board_id = b and m.user_id = auth.uid() and m.role = 'owner');
$$;

revoke execute on function public.is_board_member(uuid), public.is_board_owner(uuid) from public, anon;
grant execute on function public.is_board_member(uuid), public.is_board_owner(uuid) to authenticated;

alter table public.boards enable row level security;
alter table public.board_members enable row level security;
alter table public.board_items enable row level security;
alter table public.board_invites enable row level security;

drop policy if exists "see your boards" on public.boards;
create policy "see your boards" on public.boards for select to authenticated
  using (
    public.is_board_member(id)
    or exists (select 1 from public.board_invites i where i.board_id = boards.id and i.invitee_id = auth.uid())
  );

drop policy if exists "owner edits board" on public.boards;
create policy "owner edits board" on public.boards for update to authenticated
  using (public.is_board_owner(id)) with check (owner_id = auth.uid());

drop policy if exists "owner deletes board" on public.boards;
create policy "owner deletes board" on public.boards for delete to authenticated
  using (public.is_board_owner(id));

drop policy if exists "see fellow members" on public.board_members;
create policy "see fellow members" on public.board_members for select to authenticated
  using (public.is_board_member(board_id));

drop policy if exists "leave or remove members" on public.board_members;
create policy "leave or remove members" on public.board_members for delete to authenticated
  using (role <> 'owner' and (user_id = auth.uid() or public.is_board_owner(board_id)));

drop policy if exists "see board items" on public.board_items;
create policy "see board items" on public.board_items for select to authenticated
  using (public.is_board_member(board_id));

drop policy if exists "add board items" on public.board_items;
create policy "add board items" on public.board_items for insert to authenticated
  with check (
    user_id = auth.uid()
    and public.is_board_member(board_id)
    and (image_path is null or image_path like (auth.uid()::text || '/%'))
  );

drop policy if exists "remove board items" on public.board_items;
create policy "remove board items" on public.board_items for delete to authenticated
  using (user_id = auth.uid() or public.is_board_owner(board_id));

drop policy if exists "see invites" on public.board_invites;
create policy "see invites" on public.board_invites for select to authenticated
  using (invitee_id = auth.uid() or public.is_board_member(board_id));

drop policy if exists "invite friends" on public.board_invites;
create policy "invite friends" on public.board_invites for insert to authenticated
  with check (inviter_id = auth.uid() and public.is_board_member(board_id) and invitee_id <> auth.uid());

drop policy if exists "decline or cancel invites" on public.board_invites;
create policy "decline or cancel invites" on public.board_invites for delete to authenticated
  using (invitee_id = auth.uid() or inviter_id = auth.uid() or public.is_board_owner(board_id));

create or replace function public.limit_board_members()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (select count(*) from public.board_members where board_id = new.board_id) >= 30 then
    raise exception 'This board is full (30 people).' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists board_members_limit on public.board_members;
create trigger board_members_limit
  before insert on public.board_members
  for each row execute function public.limit_board_members();

create or replace function public.create_board(p_name text, p_description text default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Please log in first.';
  end if;
  insert into public.boards (owner_id, name, description)
  values (auth.uid(), btrim(p_name), nullif(btrim(coalesce(p_description, '')), ''))
  returning id into new_id;
  insert into public.board_members (board_id, user_id, role) values (new_id, auth.uid(), 'owner');
  return new_id;
end;
$$;

create or replace function public.accept_invite(p_board uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (select 1 from public.board_invites where board_id = p_board and invitee_id = auth.uid()) then
    raise exception 'That invitation is no longer available.' using errcode = 'P0002';
  end if;
  insert into public.board_members (board_id, user_id) values (p_board, auth.uid()) on conflict do nothing;
  delete from public.board_invites where board_id = p_board and invitee_id = auth.uid();
  return p_board;
end;
$$;

revoke execute on function public.create_board(text, text), public.accept_invite(uuid) from public, anon;
grant execute on function public.create_board(text, text), public.accept_invite(uuid) to authenticated;

alter table public.notifications add column if not exists board_id uuid references public.boards (id) on delete cascade;
alter table public.notifications alter column post_id drop not null;
alter table public.notifications drop constraint if exists notifications_type_check;
alter table public.notifications add constraint notifications_type_check check (type in ('mention', 'invite', 'friend_request', 'friend_accepted'));
alter table public.notifications drop constraint if exists notifications_ref_check;
alter table public.notifications add constraint notifications_ref_check check (
  (type = 'mention' and post_id is not null)
  or (type = 'invite' and board_id is not null)
  or type in ('friend_request', 'friend_accepted')
);

create or replace function public.notify_invite()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.notifications (user_id, actor_id, board_id, type)
  values (new.invitee_id, new.inviter_id, new.board_id, 'invite');
  return new;
end;
$$;

drop trigger if exists board_invites_notify on public.board_invites;
create trigger board_invites_notify
  after insert on public.board_invites
  for each row execute function public.notify_invite();

alter table public.posts drop constraint if exists posts_kind_check;
alter table public.posts add constraint posts_kind_check
  check (kind in ('spotify', 'youtube', 'image', 'blink', 'blink_video', 'photo'));

alter table public.posts drop constraint if exists posts_media_matches_kind;
alter table public.posts add constraint posts_media_matches_kind check (
  (kind = 'spotify' and media_id is not null and media_id ~ '^[A-Za-z0-9]{22}$' and image_path is null)
  or (kind = 'youtube' and media_id is not null and media_id ~ '^[A-Za-z0-9_-]{11}$' and image_path is null)
  or (kind = 'image' and media_id is null and image_path is not null
      and image_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]+$')
  or (kind = 'blink' and media_id is not null and media_id ~ '^[A-Za-z0-9]{22}$'
      and image_path is not null and image_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]+$')
  or (kind = 'blink_video' and media_id is not null and media_id ~ '^[A-Za-z0-9_-]{11}$'
      and image_path is not null and image_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]+$')
  or (kind = 'blink_link' and media_id is null and image_path is not null)
  or (kind = 'photo' and media_id is null and image_path is not null
      and image_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]+$')
);

drop policy if exists "create your own posts" on public.posts;
create policy "create your own posts"
  on public.posts for insert to authenticated
  with check (
    user_id = auth.uid()
    and kind in ('blink', 'blink_video', 'photo')
    and image_path like (auth.uid()::text || '/%')
    and char_length(btrim(coalesce(caption, ''))) >= 1
  );

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  kind text not null default 'idea' check (kind in ('idea', 'bug', 'other')),
  message text not null check (char_length(message) between 3 and 2000),
  page text check (char_length(page) <= 60),
  created_at timestamptz not null default now(),
  emailed_at timestamptz
);

alter table public.feedback enable row level security;
drop policy if exists "send feedback" on public.feedback;
create policy "send feedback"
  on public.feedback for insert to authenticated
  with check (user_id = auth.uid());

create or replace function public.limit_feedback()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.feedback
      where user_id = new.user_id and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'That is a lot of feedback. Please try again later.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists feedback_limit on public.feedback;
create trigger feedback_limit
  before insert on public.feedback
  for each row execute function public.limit_feedback();

drop function if exists public.join_board(text);

grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, delete on public.posts to authenticated;
grant select, delete on public.notifications to authenticated;
grant update (read_at) on public.notifications to authenticated;
grant select on public.prompts to authenticated;
grant select, delete on public.boards to authenticated;
grant update (name, description) on public.boards to authenticated;
grant select, delete on public.board_members to authenticated;
grant select, insert, delete on public.board_items to authenticated;
grant select, insert, delete on public.board_invites to authenticated;
grant insert (id, kind, message, page) on public.feedback to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'post-images', 'post-images', true, 10485760,
  array['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif', 'image/bmp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "upload to your own folder" on storage.objects;
create policy "upload to your own folder"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'post-images' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "delete from your own folder" on storage.objects;
create policy "delete from your own folder"
  on storage.objects for delete to authenticated
  using (bucket_id = 'post-images' and (storage.foldername(name))[1] = auth.uid()::text);

alter table public.posts add column if not exists media_url text;

alter table public.posts drop constraint if exists posts_kind_check;
alter table public.posts add constraint posts_kind_check
  check (kind in ('spotify', 'youtube', 'image', 'blink', 'blink_video', 'blink_link', 'photo'));

alter table public.posts drop constraint if exists posts_media_url_check;
alter table public.posts add constraint posts_media_url_check check (
  (kind = 'blink_link'
     and media_id is null
     and media_url is not null
     and char_length(media_url) <= 2000
     and media_url ~ '^https?://[A-Za-z0-9.-]+(:[0-9]+)?([/?#][^[:space:]]*)?$'
     and image_path is not null and image_path ~ '^[0-9a-f-]{36}/[A-Za-z0-9._-]+$')
  or (kind <> 'blink_link' and media_url is null)
);

drop policy if exists "create your own posts" on public.posts;
create policy "create your own posts"
  on public.posts for insert to authenticated
  with check (
    user_id = auth.uid()
    and kind in ('blink', 'blink_video', 'blink_link', 'photo')
    and image_path like (auth.uid()::text || '/%')
    and char_length(btrim(coalesce(caption, ''))) >= 1
  );

create table if not exists public.events (
  id         uuid primary key default gen_random_uuid(),
  owner_id   uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  title      text not null check (char_length(btrim(title)) between 1 and 80),
  start_date date not null,
  end_date   date not null,
  notes      text check (notes is null or char_length(notes) <= 500),
  board_id   uuid references public.boards (id) on delete set null,
  created_at timestamptz not null default now(),
  constraint events_dates_ok check (
    end_date >= start_date and end_date - start_date <= 90
    and start_date >= date '2000-01-01' and end_date <= date '2100-12-31')
);
create index if not exists events_owner_idx on public.events (owner_id);
create index if not exists events_board_idx on public.events (board_id);

alter table public.events enable row level security;

drop policy if exists "see your events and your collabs' events" on public.events;
create policy "see your events and your collabs' events"
  on public.events for select to authenticated
  using (owner_id = auth.uid() or (board_id is not null and public.is_board_member(board_id)));

drop policy if exists "add your own events" on public.events;
create policy "add your own events"
  on public.events for insert to authenticated
  with check (owner_id = auth.uid() and (board_id is null or public.is_board_member(board_id)));

drop policy if exists "edit your own events" on public.events;
create policy "edit your own events"
  on public.events for update to authenticated
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid() and (board_id is null or public.is_board_member(board_id)));

drop policy if exists "delete your own events" on public.events;
create policy "delete your own events"
  on public.events for delete to authenticated
  using (owner_id = auth.uid());

grant select, insert, delete on public.events to authenticated;
grant update (title, start_date, end_date, notes, board_id) on public.events to authenticated;

alter table public.profiles add column if not exists display_name text;

alter table public.profiles drop constraint if exists profiles_username_len;
alter table public.profiles drop constraint if exists profiles_username_format;

create or replace function public.make_handle(base text)
returns text
language plpgsql
set search_path = ''
as $$
declare
  clean text;
  candidate text;
  n int := 0;
begin
  clean := left(regexp_replace(lower(coalesce(base, '')), '[^a-z0-9_]', '', 'g'), 16);
  if char_length(clean) < 3 then
    clean := left('user' || clean, 16);
  end if;
  candidate := clean;
  while exists (select 1 from public.profiles where username = candidate) loop
    n := n + 1;
    candidate := left(clean, 20 - char_length(n::text)) || n::text;
  end loop;
  return candidate;
end;
$$;

do $$
declare
  r record;
begin
  for r in
    select id, username from public.profiles
    where display_name is null
    order by created_at, id
  loop
    update public.profiles
    set display_name = left(btrim(r.username), 40),
        username = '~' || substr(replace(r.id::text, '-', ''), 1, 18)
    where id = r.id;
  end loop;

  for r in
    select id, display_name from public.profiles
    where username like '~%'
    order by created_at, id
  loop
    update public.profiles
    set username = public.make_handle(r.display_name)
    where id = r.id;
  end loop;

  update public.profiles set display_name = left(username, 40)
  where display_name is null or btrim(display_name) = '';
end;
$$;

alter table public.profiles alter column display_name set not null;

alter table public.profiles drop constraint if exists profiles_display_name_len;
alter table public.profiles add constraint profiles_display_name_len
  check (char_length(btrim(display_name)) between 1 and 40);

alter table public.profiles add constraint profiles_username_format
  check (username ~ '^[a-z0-9_]{3,20}$');

create unique index if not exists profiles_username_key on public.profiles (username);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  wanted text := lower(coalesce(new.raw_user_meta_data ->> 'username', ''));
  handle text;
  shown text := btrim(coalesce(new.raw_user_meta_data ->> 'display_name', ''));
begin
  if wanted ~ '^[a-z0-9_]{3,20}$' and not exists (select 1 from public.profiles where username = wanted) then
    handle := wanted;
  else
    handle := public.make_handle(coalesce(nullif(wanted, ''), split_part(new.email, '@', 1)));
  end if;
  if shown = '' then
    shown := split_part(new.email, '@', 1);
  end if;
  insert into public.profiles (id, username, display_name, tz)
  values (new.id, handle, left(shown, 40), nullif(new.raw_user_meta_data ->> 'tz', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

do $$
declare
  u record;
begin
  for u in
    select id, email, raw_user_meta_data from auth.users
    where id not in (select id from public.profiles)
  loop
    insert into public.profiles (id, username, display_name)
    values (
      u.id,
      public.make_handle(coalesce(u.raw_user_meta_data ->> 'username', split_part(u.email, '@', 1))),
      left(coalesce(nullif(btrim(u.raw_user_meta_data ->> 'display_name'), ''), split_part(u.email, '@', 1)), 40)
    );
  end loop;
end;
$$;

do $$
declare
  fresh boolean := to_regclass('public.friendships') is null;
begin
  if fresh then
    create table public.friendships (
      id uuid primary key default gen_random_uuid(),
      requester_id uuid not null references public.profiles (id) on delete cascade,
      addressee_id uuid not null references public.profiles (id) on delete cascade,
      status text not null default 'pending' check (status in ('pending', 'accepted')),
      created_at timestamptz not null default now(),
      check (requester_id <> addressee_id)
    );
    insert into public.friendships (requester_id, addressee_id, status)
    select a.id, b.id, 'accepted'
    from public.profiles a
    join public.profiles b on a.id < b.id;
  end if;
end;
$$;

create unique index if not exists friendships_pair_key
  on public.friendships (least(requester_id, addressee_id), greatest(requester_id, addressee_id));
create index if not exists friendships_addressee_idx on public.friendships (addressee_id, status);
create index if not exists friendships_requester_idx on public.friendships (requester_id, status);

alter table public.friendships enable row level security;

drop policy if exists "see your own friendships" on public.friendships;
create policy "see your own friendships"
  on public.friendships for select to authenticated
  using (requester_id = auth.uid() or addressee_id = auth.uid());

create or replace function public.are_friends(other uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.friendships f
    where f.status = 'accepted'
      and ((f.requester_id = auth.uid() and f.addressee_id = other)
        or (f.addressee_id = auth.uid() and f.requester_id = other))
  );
$$;

create or replace function public.can_see_profile(other uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select other = auth.uid()
    or exists (
      select 1 from public.friendships f
      where (f.requester_id = auth.uid() and f.addressee_id = other)
         or (f.addressee_id = auth.uid() and f.requester_id = other)
    )
    or exists (
      select 1 from public.board_members a
      join public.board_members b on b.board_id = a.board_id
      where a.user_id = auth.uid() and b.user_id = other
    );
$$;

revoke execute on function public.are_friends(uuid), public.can_see_profile(uuid) from public, anon;
grant execute on function public.are_friends(uuid), public.can_see_profile(uuid) to authenticated;

drop policy if exists "profiles readable by members" on public.profiles;
drop policy if exists "profiles visible to you" on public.profiles;
create policy "profiles visible to you"
  on public.profiles for select to authenticated
  using (public.can_see_profile(id));

drop policy if exists "posts readable by members" on public.posts;
drop policy if exists "posts visible to friends" on public.posts;
create policy "posts visible to friends"
  on public.posts for select to authenticated
  using (user_id = auth.uid() or public.are_friends(user_id));

alter table public.notifications drop constraint if exists notifications_type_check;
alter table public.notifications add constraint notifications_type_check
  check (type in ('mention', 'invite', 'friend_request', 'friend_accepted'));

alter table public.notifications drop constraint if exists notifications_ref_check;
alter table public.notifications add constraint notifications_ref_check check (
  (type = 'mention' and post_id is not null)
  or (type = 'invite' and board_id is not null)
  or type in ('friend_request', 'friend_accepted')
);

create or replace function public.username_available(wanted text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select lower(coalesce(wanted, '')) ~ '^[a-z0-9_]{3,20}$'
    and not exists (select 1 from public.profiles where username = lower(wanted));
$$;

revoke execute on function public.username_available(text) from public;
grant execute on function public.username_available(text) to anon, authenticated;

create or replace function public.search_profiles(q text)
returns table (id uuid, username text, display_name text, avatar_path text, relation text)
language sql
stable
security definer
set search_path = ''
as $$
  select p.id, p.username, p.display_name, p.avatar_path,
         case
           when exists (select 1 from public.friendships f
                        where f.status = 'accepted'
                          and ((f.requester_id = auth.uid() and f.addressee_id = p.id)
                            or (f.addressee_id = auth.uid() and f.requester_id = p.id))) then 'friend'
           when exists (select 1 from public.friendships f
                        where f.status = 'pending' and f.requester_id = auth.uid() and f.addressee_id = p.id) then 'sent'
           when exists (select 1 from public.friendships f
                        where f.status = 'pending' and f.addressee_id = auth.uid() and f.requester_id = p.id) then 'incoming'
           else 'none'
         end as relation
  from public.profiles p
  where auth.uid() is not null
    and p.id <> auth.uid()
    and char_length(btrim(q)) >= 2
    and p.username like replace(replace(lower(regexp_replace(btrim(q), '^@', '')), '_', '\_'), '%', '\%') || '%'
  order by p.username
  limit 8;
$$;

revoke execute on function public.search_profiles(text) from public, anon;
grant execute on function public.search_profiles(text) to authenticated;

create or replace function public.send_friend_request(handle text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  target uuid;
  existing public.friendships;
begin
  if me is null then
    raise exception 'Not signed in' using errcode = '28000';
  end if;
  select id into target from public.profiles where username = lower(regexp_replace(btrim(handle), '^@', ''));
  if target is null then
    return 'notfound';
  end if;
  if target = me then
    return 'self';
  end if;
  select * into existing from public.friendships f
  where (f.requester_id = me and f.addressee_id = target) or (f.requester_id = target and f.addressee_id = me);
  if found then
    if existing.status = 'accepted' then
      return 'friends';
    end if;
    if existing.requester_id = me then
      return 'sent';
    end if;
    update public.friendships set status = 'accepted' where id = existing.id;
    delete from public.notifications
      where user_id = me and actor_id = target and type = 'friend_request';
    insert into public.notifications (user_id, actor_id, type) values (target, me, 'friend_accepted');
    return 'accepted';
  end if;
  insert into public.friendships (requester_id, addressee_id) values (me, target);
  insert into public.notifications (user_id, actor_id, type) values (target, me, 'friend_request');
  return 'sent';
end;
$$;

create or replace function public.respond_friend_request(request uuid, accept boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
  fr public.friendships;
begin
  select * into fr from public.friendships
  where id = request and addressee_id = me and status = 'pending';
  if not found then
    return;
  end if;
  delete from public.notifications
    where user_id = me and actor_id = fr.requester_id and type = 'friend_request';
  if accept then
    update public.friendships set status = 'accepted' where id = fr.id;
    insert into public.notifications (user_id, actor_id, type) values (fr.requester_id, me, 'friend_accepted');
  else
    delete from public.friendships where id = fr.id;
  end if;
end;
$$;

create or replace function public.remove_friend(other uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := auth.uid();
begin
  delete from public.friendships
  where (requester_id = me and addressee_id = other) or (requester_id = other and addressee_id = me);
  delete from public.notifications
  where type in ('friend_request', 'friend_accepted')
    and ((user_id = me and actor_id = other) or (user_id = other and actor_id = me));
end;
$$;

revoke execute on function public.send_friend_request(text), public.respond_friend_request(uuid, boolean),
  public.remove_friend(uuid) from public, anon;
grant execute on function public.send_friend_request(text), public.respond_friend_request(uuid, boolean),
  public.remove_friend(uuid) to authenticated;

grant select on public.friendships to authenticated;

create or replace function public.notify_mentions()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.caption is null or position('@' in new.caption) = 0 then
    return new;
  end if;

  insert into public.notifications (user_id, actor_id, post_id, type)
  select p.id, new.user_id, new.id, 'mention'
  from public.profiles p
  join public.friendships f
    on f.status = 'accepted'
   and ((f.requester_id = new.user_id and f.addressee_id = p.id)
     or (f.addressee_id = new.user_id and f.requester_id = p.id))
  where p.id <> new.user_id
    and lower(new.caption) ~ ('(^|[^a-z0-9_])@' || p.username || '($|[^a-z0-9_])')
  on conflict do nothing;

  return new;
end;
$$;

drop policy if exists "invite friends" on public.board_invites;
create policy "invite friends" on public.board_invites for insert to authenticated
  with check (
    inviter_id = auth.uid()
    and public.is_board_member(board_id)
    and invitee_id <> auth.uid()
    and public.are_friends(invitee_id)
  );

create or replace function public.lock_username()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.username is distinct from old.username and auth.uid() is not null then
    raise exception 'Usernames cannot be changed' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_lock_username on public.profiles;
create trigger profiles_lock_username
  before update of username on public.profiles
  for each row execute function public.lock_username();

create table if not exists public.profile_details (
  id uuid primary key references public.profiles (id) on delete cascade,
  birth_month smallint,
  birth_day smallint,
  location_name text,
  location_lat double precision,
  location_lon double precision,
  constraint profile_details_birthday_valid check (
    (birth_month is null and birth_day is null)
    or (
      birth_month between 1 and 12
      and birth_day between 1 and (
        case birth_month when 2 then 29 when 4 then 30 when 6 then 30 when 9 then 30 when 11 then 30 else 31 end
      )
    )
  ),
  constraint profile_details_location_valid check (
    (location_lat is null and location_lon is null and location_name is null)
    or (location_lat between -90 and 90 and location_lon between -180 and 180
        and char_length(location_name) between 1 and 80)
  )
);

do $$
begin
  if exists (select 1 from information_schema.columns
             where table_schema = 'public' and table_name = 'profiles' and column_name = 'birth_month') then
    insert into public.profile_details (id, birth_month, birth_day)
    select id, birth_month, birth_day from public.profiles
    where birth_month is not null
    on conflict (id) do nothing;
    alter table public.profiles drop column birth_month, drop column birth_day;
  end if;
  if exists (select 1 from information_schema.columns
             where table_schema = 'public' and table_name = 'profiles' and column_name = 'location_name') then
    insert into public.profile_details (id, location_name, location_lat, location_lon)
    select id, location_name, location_lat, location_lon from public.profiles
    where location_name is not null
    on conflict (id) do update
      set location_name = excluded.location_name,
          location_lat = excluded.location_lat,
          location_lon = excluded.location_lon;
    alter table public.profiles drop column location_name, drop column location_lat, drop column location_lon;
  end if;
end;
$$;

alter table public.profile_details enable row level security;

drop policy if exists "details visible to you and friends" on public.profile_details;
create policy "details visible to you and friends"
  on public.profile_details for select to authenticated
  using (id = auth.uid() or public.are_friends(id));

drop policy if exists "add your own details" on public.profile_details;
create policy "add your own details"
  on public.profile_details for insert to authenticated
  with check (id = auth.uid());

drop policy if exists "update your own details" on public.profile_details;
create policy "update your own details"
  on public.profile_details for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

grant select, insert, update on public.profile_details to authenticated;
