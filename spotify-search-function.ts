import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
}

let token: { value: string; expires: number } | null = null;

async function getToken(id: string, secret: string): Promise<string> {
  if (token && token.expires > Date.now() + 30_000) return token.value;
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + btoa(id + ':' + secret),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) throw new Error('Spotify sign-in failed (' + res.status + '). Check the client ID and secret.');
  const data = await res.json();
  token = { value: data.access_token, expires: Date.now() + data.expires_in * 1000 };
  return token.value;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const id = Deno.env.get('SPOTIFY_CLIENT_ID');
    const secret = Deno.env.get('SPOTIFY_CLIENT_SECRET');
    if (!id || !secret) return json({ error: 'Spotify search is not set up yet.' }, 500);

    const userClient = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
    });
    const { data: userData } = await userClient.auth.getUser();
    if (!userData?.user) return json({ error: 'Please log in first.' }, 401);

    const body = await req.json();
    const q = typeof body?.q === 'string' ? body.q.trim().slice(0, 100) : '';
    if (q.length < 2) return json({ tracks: [] });

    const access = await getToken(id, secret);
    const res = await fetch(
      'https://api.spotify.com/v1/search?type=track&limit=8&q=' + encodeURIComponent(q),
      { headers: { Authorization: 'Bearer ' + access } },
    );
    if (!res.ok) return json({ error: 'Spotify search failed (' + res.status + ').' }, 502);

    const data = await res.json();
    const tracks = (data?.tracks?.items ?? []).map((t: any) => ({
      id: t.id,
      title: t.name,
      artists: (t.artists ?? []).map((a: any) => a.name).join(', '),
      cover: (t.album?.images ?? [])[1]?.url ?? (t.album?.images ?? [])[0]?.url ?? null,
      album: t.album?.name ?? '',
      ms: typeof t.duration_ms === 'number' ? t.duration_ms : 0,
    }));
    return json({ tracks });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
