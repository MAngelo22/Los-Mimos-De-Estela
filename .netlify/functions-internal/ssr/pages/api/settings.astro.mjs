import { g as getAuthenticatedAdmin, b as getRefreshCookieName, a as getSessionCookieName, c as adminCookieOptions } from '../../chunks/adminAuth_CU7KLIK4.mjs';
import { g as getSiteSettings, u as updateSiteSettings } from '../../chunks/siteSettings_Dz79H2VV.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const GET = async () => {
  const settings = await getSiteSettings();
  return new Response(JSON.stringify(settings), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
};
const PUT = async ({ request, cookies }) => {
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
    const whatsappNumber = String(body?.whatsappNumber || "").trim();
    const contactEmail = String(body?.contactEmail || "").trim();
    if (!whatsappNumber || !contactEmail) {
      return new Response(
        JSON.stringify({ error: "WhatsApp y email son obligatorios" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" }
        }
      );
    }
    const settings = await updateSiteSettings({ whatsappNumber, contactEmail });
    return new Response(JSON.stringify(settings), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error updating settings:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Error al guardar ajustes"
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
  GET,
  PUT,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
