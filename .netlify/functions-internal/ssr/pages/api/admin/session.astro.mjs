import { g as getAuthenticatedAdmin, b as getRefreshCookieName, a as getSessionCookieName, c as adminCookieOptions } from '../../../chunks/adminAuth_CU7KLIK4.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const GET = async ({ cookies }) => {
  const result = await getAuthenticatedAdmin(
    cookies.get(getSessionCookieName())?.value,
    cookies.get(getRefreshCookieName())?.value
  );
  if (result.authenticated && result.accessToken && result.refreshToken) {
    cookies.set(getSessionCookieName(), result.accessToken, adminCookieOptions());
    cookies.set(getRefreshCookieName(), result.refreshToken, adminCookieOptions());
  }
  return new Response(
    JSON.stringify({
      authenticated: result.authenticated,
      email: result.authenticated ? result.user.email : null
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" }
    }
  );
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
