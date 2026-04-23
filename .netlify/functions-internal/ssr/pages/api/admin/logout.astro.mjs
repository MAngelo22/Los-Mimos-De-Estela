import { a as getSessionCookieName, c as adminCookieOptions, b as getRefreshCookieName } from '../../../chunks/adminAuth_CU7KLIK4.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const POST = async ({ cookies }) => {
  cookies.delete(getSessionCookieName(), adminCookieOptions());
  cookies.delete(getRefreshCookieName(), adminCookieOptions());
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
