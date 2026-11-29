import { NextResponse, type NextRequest } from 'next/server';

/**
 * /admin is not linked from the site, but a URL is a weak secret. Setting
 * ADMIN_PASSWORD in the environment turns on an HTTP basic-auth prompt for the
 * moderation screen and its API; leaving it unset keeps local work frictionless.
 */
const REALM = 'Basic realm="rez admin", charset="UTF-8"';

export function middleware(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return NextResponse.next();

  const header = request.headers.get('authorization') ?? '';
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6));
      const given = decoded.slice(decoded.indexOf(':') + 1);
      if (given === password) return NextResponse.next();
    } catch {
      // fall through to the challenge
    }
  }

  return new NextResponse('authentication required', {
    status: 401,
    headers: { 'www-authenticate': REALM },
  });
}

export const config = { matcher: ['/admin', '/api/admin/:path*'] };
