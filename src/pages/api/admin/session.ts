import type { APIRoute } from 'astro';
import {
  adminCookieOptions,
  getAuthenticatedAdmin,
  getRefreshCookieName,
  getSessionCookieName,
} from '../../../lib/adminAuth';

export const prerender = false;

export const GET: APIRoute = async ({ cookies }) => {
  const result = await getAuthenticatedAdmin(
    cookies.get(getSessionCookieName())?.value,
    cookies.get(getRefreshCookieName())?.value
  );

  if (result.authenticated && result.accessToken && result.refreshToken) {
    cookies.set(getSessionCookieName(), result.accessToken, adminCookieOptions());
    cookies.set(getRefreshCookieName(), result.refreshToken, adminCookieOptions());
  }

  return new Response(
    JSON.stringify({
      authenticated: result.authenticated,
      email: result.authenticated ? result.user.email : null,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
