import type { APIRoute } from 'astro';
import {
  adminCookieOptions,
  getRefreshCookieName,
  getSessionCookieName,
} from '../../../lib/adminAuth';

export const prerender = false;

export const POST: APIRoute = async ({ cookies }) => {
  cookies.delete(getSessionCookieName(), adminCookieOptions());
  cookies.delete(getRefreshCookieName(), adminCookieOptions());

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
