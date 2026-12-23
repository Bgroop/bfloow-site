import { getStore } from '@netlify/blobs';

declare const Netlify: { env: { get(k: string): string | undefined } };

const REGIONS = ['cat', 'cav'];
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60_000;
const SESSION_S = 12 * 3600;
const ITER = 20_000;

const enc = new TextEncoder();
const env = (k: string) => Netlify.env.get(k) ?? '';
const hex = (b: ArrayBuffer) =>
  [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');

function safeEq(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

async function pbkdf2(key: string, salt: string) {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: ITER },
    k,
    256,
  );
  return hex(bits);
}

async function matches(key: string, stored: string) {
  const [salt, hash] = stored.split(':');
  return !!salt && !!hash && safeEq(await pbkdf2(key, salt), hash);
}

async function sign(data: string) {
  const k = await crypto.subtle.importKey(
    'raw',
    enc.encode(env('GROWTH_SECRET')),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(data)));
}

async function session(req: Request): Promise<string[]> {
  const raw = req.headers.get('cookie')?.match(/(?:^|;\s*)growth=([^;]+)/)?.[1];
  const [regions, exp, sig] = raw?.split('.') ?? [];
  if (!regions || !exp || !sig || Number(exp) < Date.now() / 1000) return [];
  return safeEq(await sign(`${regions}.${exp}`), sig) ? regions.split('-') : [];
}

const json = (body: unknown, status: number, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });

async function login(req: Request, ip: string) {
  const store = getStore('growth-attempts');
  let rec = ((await store.get(ip, { type: 'json' })) as { n: number; until: number } | null) ?? {
    n: 0,
    until: 0,
  };
  const now = Date.now();
  if (rec.until > now)
    return json({ error: 'locked', minutes: Math.ceil((rec.until - now) / 60_000) }, 429);
  if (rec.until) rec = { n: 0, until: 0 };

  const body = await req.json().catch(() => ({}));
  const { region, key } = body as { region?: string; key?: string };
  if (!region || !REGIONS.includes(region) || typeof key !== 'string' || key.length > 128)
    return json({ error: 'bad' }, 400);

  let granted: string[] = [];
  if (await matches(key, env('GROWTH_HASH_AGENCIA'))) granted = REGIONS;
  else if (await matches(key, env('GROWTH_HASH_' + region.toUpperCase()))) granted = [region];

  if (!granted.length) {
    rec.n++;
    if (rec.n >= MAX_FAILS) {
      await store.setJSON(ip, { n: 0, until: now + LOCK_MS });
      return json({ error: 'locked', minutes: LOCK_MS / 60_000 }, 429);
    }
    await store.setJSON(ip, rec);
    return json({ error: 'wrong', left: MAX_FAILS - rec.n }, 401);
  }

  await store.delete(ip);
  const data = `${granted.join('-')}.${Math.floor(now / 1000) + SESSION_S}`;
  const cookie = `growth=${data}.${await sign(data)}; Path=/growth; Max-Age=${SESSION_S}; HttpOnly; Secure; SameSite=Lax`;
  return json({ ok: true }, 200, { 'Set-Cookie': cookie });
}

export default async (req: Request, ctx: { ip: string; next(): Promise<Response> }) => {
  if (!env('GROWTH_SECRET')) return new Response('Portal no configurado', { status: 503 });
  const url = new URL(req.url);
  const seg = url.pathname.split('/').filter(Boolean)[1] ?? '';

  if (seg === 'login')
    return req.method === 'POST' ? login(req, ctx.ip) : new Response(null, { status: 405 });
  if (!seg || seg === 'index.html') return ctx.next();

  if (REGIONS.includes(seg) && (await session(req)).includes(seg)) {
    const res = await ctx.next();
    res.headers.set('Cache-Control', 'private, no-store');
    return res;
  }
  return Response.redirect(
    new URL(REGIONS.includes(seg) ? `/growth?r=${seg}` : '/growth', url),
    302,
  );
};

export const config = { path: '/growth/*' };
