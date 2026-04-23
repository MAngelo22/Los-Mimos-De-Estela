import { g as getAuthenticatedAdmin, a as getSessionCookieName, b as getRefreshCookieName, c as adminCookieOptions } from '../../../chunks/adminAuth_CU7KLIK4.mjs';
import { u as uploadProductImage } from '../../../chunks/supabase_CyXHK8RW.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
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
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return new Response(JSON.stringify({ error: "Debes seleccionar una imagen." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    const imageUrl = await uploadProductImage(file);
    return new Response(JSON.stringify({ imageUrl }), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error uploading product image:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "No se pudo subir la imagen del producto."
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
