import type { APIRoute } from 'astro';
import {
  adminCookieOptions,
  getAuthenticatedAdmin,
  getRefreshCookieName,
  getSessionCookieName,
} from '../../../lib/adminAuth';
import { resolveInstagramImage } from '../../../lib/instagram';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const auth = await getAuthenticatedAdmin(
      cookies.get(getSessionCookieName())?.value,
      cookies.get(getRefreshCookieName())?.value
    );

    if (!auth.authenticated) {
      return new Response(JSON.stringify({ error: 'No autorizado' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (auth.accessToken && auth.refreshToken) {
      cookies.set(getSessionCookieName(), auth.accessToken, adminCookieOptions());
      cookies.set(getRefreshCookieName(), auth.refreshToken, adminCookieOptions());
    }

    const body = await request.json();
    const instagramUrl = String(body?.url || '').trim();

    if (!instagramUrl) {
      return new Response(
        JSON.stringify({ error: 'Debes indicar una URL de Instagram.' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const result = await resolveInstagramImage(instagramUrl);
    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error resolving Instagram image:', error);
    return new Response(
      JSON.stringify({
        error:
          error instanceof Error
            ? error.message
            : 'No se pudo obtener la imagen desde Instagram.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
