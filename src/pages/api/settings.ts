import type { APIRoute } from 'astro';
import {
  adminCookieOptions,
  getAuthenticatedAdmin,
  getRefreshCookieName,
  getSessionCookieName,
} from '../../lib/adminAuth';
import { getSiteSettings, updateSiteSettings } from '../../lib/siteSettings';

export const prerender = false;

export const GET: APIRoute = async () => {
  const settings = await getSiteSettings();
  return new Response(JSON.stringify(settings), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PUT: APIRoute = async ({ request, cookies }) => {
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

  try {
    const body = await request.json();
    const whatsappNumber = String(body?.whatsappNumber || '').trim();
    const contactEmail = String(body?.contactEmail || '').trim();

    if (!whatsappNumber || !contactEmail) {
      return new Response(
        JSON.stringify({ error: 'WhatsApp y email son obligatorios' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const settings = await updateSiteSettings({ whatsappNumber, contactEmail });
    return new Response(JSON.stringify(settings), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error updating settings:', error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Error al guardar ajustes',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
