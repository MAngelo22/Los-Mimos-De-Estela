import { renderers } from './renderers.mjs';
import { s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_CvSoi7hX.mjs';
import { manifest } from './manifest_B6lOSWAl.mjs';
import { createExports } from '@astrojs/netlify/ssr-function.js';

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/admin.astro.mjs');
const _page2 = () => import('./pages/api/admin/instagram-image.astro.mjs');
const _page3 = () => import('./pages/api/admin/login.astro.mjs');
const _page4 = () => import('./pages/api/admin/logout.astro.mjs');
const _page5 = () => import('./pages/api/admin/session.astro.mjs');
const _page6 = () => import('./pages/api/admin/upload-image.astro.mjs');
const _page7 = () => import('./pages/api/product-groups.astro.mjs');
const _page8 = () => import('./pages/api/products/_id_.astro.mjs');
const _page9 = () => import('./pages/api/products.astro.mjs');
const _page10 = () => import('./pages/api/settings.astro.mjs');
const _page11 = () => import('./pages/contacto.astro.mjs');
const _page12 = () => import('./pages/productos.astro.mjs');
const _page13 = () => import('./pages/index.astro.mjs');

const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/admin.astro", _page1],
    ["src/pages/api/admin/instagram-image.ts", _page2],
    ["src/pages/api/admin/login.ts", _page3],
    ["src/pages/api/admin/logout.ts", _page4],
    ["src/pages/api/admin/session.ts", _page5],
    ["src/pages/api/admin/upload-image.ts", _page6],
    ["src/pages/api/product-groups.ts", _page7],
    ["src/pages/api/products/[id].ts", _page8],
    ["src/pages/api/products.ts", _page9],
    ["src/pages/api/settings.ts", _page10],
    ["src/pages/contacto.astro", _page11],
    ["src/pages/productos.astro", _page12],
    ["src/pages/index.astro", _page13]
]);
const serverIslandMap = new Map();
const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = undefined;
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (_start in serverEntrypointModule) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, pageMap };
