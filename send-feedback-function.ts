import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
}

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const url = Deno.env.get('SUPABASE_URL')!;
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const resendKey = Deno.env.get('RESEND_API_KEY');
    const to = Deno.env.get('FEEDBACK_TO');
    const from = Deno.env.get('FEEDBACK_FROM') || 'Chronogram <onboarding@resend.dev>';
    if (!resendKey || !to) return json({ error: 'RESEND_API_KEY and FEEDBACK_TO are not set.' }, 500);

    const userClient = createClient(url, anonKey, {
      global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
    });
    const { data: userData } = await userClient.auth.getUser();
    const user = userData?.user;
    if (!user) return json({ error: 'Please log in first.' }, 401);

    const { id } = await req.json();
    if (typeof id !== 'string') return json({ error: 'Missing id.' }, 400);

    const admin = createClient(url, serviceKey);
    const { data: row } = await admin.from('feedback').select('*').eq('id', id).eq('user_id', user.id).maybeSingle();
    if (!row) return json({ error: 'Feedback not found.' }, 404);
    if (row.emailed_at) return json({ ok: true });

    const { data: profile } = await admin.from('profiles').select('username, display_name').eq('id', user.id).maybeSingle();
    const name = profile ? `${profile.display_name} (@${profile.username})` : 'Someone';
    const label = row.kind === 'bug' ? 'Bug' : row.kind === 'idea' ? 'Idea' : 'Feedback';

    const text = `${label} from ${name}\n(${user.email ?? 'no email'})\nPage: ${row.page ?? 'unknown'}\n\n${row.message}`;
    const html = `<p><strong>${label}</strong> from <strong>${escapeHtml(name)}</strong> (${escapeHtml(user.email ?? 'no email')})<br>`
      + `<small>Page: ${escapeHtml(row.page ?? 'unknown')}</small></p>`
      + `<p style="white-space:pre-wrap">${escapeHtml(row.message)}</p>`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: user.email ?? undefined,
        subject: `[Chronogram ${label.toLowerCase()}] from ${name}`,
        text,
        html,
      }),
    });
    if (!res.ok) return json({ error: 'Email service said: ' + (await res.text()) }, 502);

    await admin.from('feedback').update({ emailed_at: new Date().toISOString() }).eq('id', id);
    return json({ ok: true });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
