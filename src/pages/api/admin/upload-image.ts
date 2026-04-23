import type { APIRoute } from 'astro';
import {
  adminCookieOptions,
  getAuthenticatedAdmin,
  getRefreshCookieName,
  getSessionCookieName,
} from '../../../lib/adminAuth';
import { uploadProductImage } from '../../../lib/supabase';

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

    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return new Response(JSON.stringify({ error: 'Debes seleccionar una imagen.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const imageUrl = await uploadProductImage(file);
    return new Response(JSON.stringify({ imageUrl }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error uploading product image:', error);
    return new Response(
      JSON.stringify({
        error:
          error instanceof Error ? error.message : 'No se pudo subir la imagen del producto.',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
