import type { APIRoute } from 'astro';
import { getProducts, addProduct } from '../../lib/supabase';
import {
  adminCookieOptions,
  getAuthenticatedAdmin,
  getRefreshCookieName,
  getSessionCookieName,
} from '../../lib/adminAuth';
import { validateProductInput } from '../../lib/productInput';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const products = await getProducts();
    return new Response(JSON.stringify(products), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return new Response(JSON.stringify({ error: 'Error fetching products' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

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
    const parsed = validateProductInput(body);
    if (!parsed.data) {
      return new Response(JSON.stringify({ error: parsed.error }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const product = await addProduct(parsed.data);

    if (!product) {
      return new Response(
        JSON.stringify({
          error: 'No se pudo guardar el producto.',
        }),
        {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(JSON.stringify(product), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error adding product:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Error adding product' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
