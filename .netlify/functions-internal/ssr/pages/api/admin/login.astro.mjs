import { s as signInAdmin, a as getSessionCookieName, c as adminCookieOptions, b as getRefreshCookieName } from '../../../chunks/adminAuth_CU7KLIK4.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const POST = async ({ request, cookies }) => {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim();
    const password = String(body?.password || "");
    const session = await signInAdmin(email, password);
    cookies.set(getSessionCookieName(), session.accessToken, adminCookieOptions());
    cookies.set(getRefreshCookieName(), session.refreshToken, adminCookieOptions());
    return new Response(
      JSON.stringify({ success: true, email: session.user.email || email }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" }
      }
    );
  } catch (error) {
    console.error("Error during admin login:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "No se pudo iniciar sesion"
      }),
      {
        status: 401,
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
