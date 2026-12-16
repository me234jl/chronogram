import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const BUCKET = 'post-images';

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const url = Deno.env.get('SUPABASE_URL')!;
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    const userClient = createClient(url, anonKey, {
      global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
    });
    const { data: userData } = await userClient.auth.getUser();
    const user = userData?.user;
    if (!user) return json({ error: 'Please log in first.' }, 401);

    const { confirm } = await req.json();
    const admin = createClient(url, serviceKey);

    const { data: profile } = await admin.from('profiles').select('username').eq('id', user.id).maybeSingle();
    if (!profile || typeof confirm !== 'string' || confirm.trim().replace(/^@/, '').toLowerCase() !== profile.username) {
      return json({ error: 'Type your username exactly to confirm.' }, 400);
    }

    const paths: string[] = [];
    for (let page = 0; page < 200; page++) {
      const { data, error } = await admin.storage.from(BUCKET).list(user.id, { limit: 100, offset: page * 100 });
      if (error) return json({ error: error.message }, 500);
      if (!data || data.length === 0) break;
      data.forEach((f) => paths.push(`${user.id}/${f.name}`));
      if (data.length < 100) break;
    }
    for (let i = 0; i < paths.length; i += 100) {
      const { error } = await admin.storage.from(BUCKET).remove(paths.slice(i, i + 100));
      if (error) return json({ error: error.message }, 500);
    }

    const { error: delError } = await admin.auth.admin.deleteUser(user.id);
    if (delError) return json({ error: delError.message }, 500);

    return json({ ok: true, files: paths.length });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
