import { e as getProducts, f as addProduct } from '../../chunks/supabase_CyXHK8RW.mjs';
import { g as getAuthenticatedAdmin, a as getSessionCookieName, b as getRefreshCookieName, c as adminCookieOptions } from '../../chunks/adminAuth_CU7KLIK4.mjs';
import { v as validateProductInput } from '../../chunks/productInput_BOzLlSC_.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const GET = async () => {
  try {
    const products = await getProducts();
    return new Response(JSON.stringify(products), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return new Response(JSON.stringify({ error: "Error fetching products" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
const POST = async ({ request, cookies }) => {
  try {
    const auth = await getAuthenticatedAdmin(
      cookies.get(getSessionCookieName())?.value,
      cookies.get(getRefreshCookieName())?.value
    );
    if (!auth.authenticated) {
      return new Response(JSON.stringify({ error: "No autorizado" }), {
        status: 401,
        headers: { "Content-Type": "application/json" }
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
        headers: { "Content-Type": "application/json" }
      });
    }
    const product = await addProduct(parsed.data);
    if (!product) {
      return new Response(
        JSON.stringify({
          error: "No se pudo guardar el producto."
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" }
        }
      );
    }
    return new Response(JSON.stringify(product), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error adding product:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Error adding product" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
