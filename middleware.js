// Basic auth in front of everything. This is investor material: only the
// two people holding INVESTOR_USER / INVESTOR_PASS (sensitive env vars on the
// Vercel project) can open it. With the env vars missing it fails closed.
export const config = { matcher: '/(.*)' };

export default function middleware(request) {
  const user = process.env.INVESTOR_USER;
  const pass = process.env.INVESTOR_PASS;
  const header = request.headers.get('authorization') || '';
  if (user && pass && header.startsWith('Basic ')) {
    let decoded = '';
    try { decoded = atob(header.slice(6)); } catch (e) {}
    const i = decoded.indexOf(':');
    if (i > 0 && decoded.slice(0, i) === user && decoded.slice(i + 1) === pass) return;
  }
  return new Response('Sign in to open this page.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Gather investor materials", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=UTF-8',
      'Cache-Control': 'no-store',
    },
  });
}
