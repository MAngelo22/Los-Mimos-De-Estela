import type { APIRoute } from 'astro';
import { deleteProduct, updateProduct } from '../../../lib/supabase';
import {
  adminCookieOptions,
  getAuthenticatedAdmin,
  getRefreshCookieName,
  getSessionCookieName,
} from '../../../lib/adminAuth';
import { validateProductInput } from '../../../lib/productInput';

export const prerender = false;

export const PUT: APIRoute = async ({ params, request, cookies }) => {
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

    const { id } = params;
    if (!id) {
      return new Response(JSON.stringify({ error: 'Product ID is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const updates = await request.json();
    const parsed = validateProductInput(updates);
    if (!parsed.data) {
      return new Response(JSON.stringify({ error: parsed.error }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const updated = await updateProduct(id, parsed.data);

    if (!updated) {
      return new Response(JSON.stringify({ error: 'Error updating product' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify(updated), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error updating product:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Error updating product' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

export const DELETE: APIRoute = async ({ params, cookies }) => {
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

    const { id } = params;

    if (!id) {
      return new Response(JSON.stringify({ error: 'Product ID is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const success = await deleteProduct(id);

    if (!success) {
      return new Response(JSON.stringify({ error: 'Error deleting product' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Error deleting product' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
