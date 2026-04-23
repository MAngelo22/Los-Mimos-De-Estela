import type { APIRoute } from 'astro';
import {
  adminCookieOptions,
  getRefreshCookieName,
  getSessionCookieName,
  signInAdmin,
} from '../../../lib/adminAuth';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const body = await request.json();
    const email = String(body?.email || '').trim();
    const password = String(body?.password || '');

    const session = await signInAdmin(email, password);
    cookies.set(getSessionCookieName(), session.accessToken, adminCookieOptions());
    cookies.set(getRefreshCookieName(), session.refreshToken, adminCookieOptions());

    return new Response(
      JSON.stringify({ success: true, email: session.user.email || email }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error during admin login:', error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'No se pudo iniciar sesion',
      }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
