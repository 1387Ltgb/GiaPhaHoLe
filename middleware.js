export const config = { matcher: '/:path*' };

export default function middleware(request) {
  const pass = process.env.SITE_PASSWORD;
  const auth = request.headers.get('authorization');
  if (pass && auth === 'Basic ' + btoa('admin:' + pass)) return;

  return new Response('Can mat khau', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Bao ve"' },
  });
}
