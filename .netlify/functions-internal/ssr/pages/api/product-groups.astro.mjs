import { g as getProductGroups, a as addProductGroup, d as deleteProductGroup } from '../../chunks/supabase_CyXHK8RW.mjs';
import { g as getAuthenticatedAdmin, b as getRefreshCookieName, a as getSessionCookieName, c as adminCookieOptions } from '../../chunks/adminAuth_CU7KLIK4.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const GET = async () => {
  try {
    const groups = await getProductGroups();
    return new Response(JSON.stringify(groups), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error fetching product groups:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Error al cargar los grupos."
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};
const POST = async ({ request, cookies }) => {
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
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const created = await addProductGroup(name);
    return new Response(JSON.stringify({ name: created }), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "No se pudo crear el grupo."
      }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};
const DELETE = async ({ request, cookies }) => {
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
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const deleted = await deleteProductGroup(name);
    if (!deleted) {
      return new Response(JSON.stringify({ error: "Grupo no encontrado." }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "No se pudo eliminar el grupo."
      }),
      {
        status: 400,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  DELETE,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
