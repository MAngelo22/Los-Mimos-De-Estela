import { c as createComponent, r as renderTemplate, a as addAttribute, e as renderHead, f as renderSlot, b as createAstro } from './astro/server_Bc7B5g42.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';
/* empty css                         */

const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title } = Astro2.props;
  const currentPath = Astro2.url.pathname;
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  return renderTemplate`<html lang="es"> <head><meta charset="UTF-8"><meta name="description" content="Los mimos de Estela: artesania hecha a mano con catalogo online y pedidos personalizados."><meta name="viewport" content="width=device-width"><link rel="icon" type="image/png" href="/logo_mimos.png"><link rel="apple-touch-icon" href="/logo_mimos.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:wght@600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet"><meta name="generator"${addAttribute(Astro2.generator, "content")}><title>${title}</title>${renderHead()}</head> <body> <div class="bg-ornament" aria-hidden="true"></div> <div class="texture-layer" aria-hidden="true"></div> <nav> <div class="nav-content"> <a href="/" class="logo" aria-label="Los mimos de Estela"> <img src="/logo_mimos.png" alt="Los mimos de Estela" class="logo-image"> <span class="logo-copy"> <span class="logo-small">Los mimos de Estela</span> <span class="logo-tag">Joyitas y detalles artesanales</span> </span> </a> <div class="nav-links"> <a href="/"${addAttribute(currentPath === "/" ? "active-link" : "", "class")}>Inicio</a> <a href="/productos"${addAttribute(currentPath === "/productos" ? "active-link" : "", "class")}>
Productos
</a> <a href="/contacto"${addAttribute(currentPath === "/contacto" ? "active-link" : "", "class")}>
Contacto
</a> <a href="https://www.instagram.com/losmimosdeestela/" target="_blank" rel="noreferrer" class="instagram-link">
Instagram
</a> <a href="/contacto"${addAttribute(`cta-link ${currentPath === "/contacto" ? "active-link" : ""}`, "class")}>
Encargo a medida
</a> <a href="/admin"${addAttribute(`admin-link ${currentPath === "/admin" ? "active-link" : ""}`, "class")}>
Admin
</a> </div> </div> </nav> <main> ${renderSlot($$result, $$slots["default"])} </main> <footer> <p>&copy; ${currentYear} Los mimos de Estela</p> <p>Artesania personalizada para regalar, sorprender y guardar recuerdos bonitos.</p> </footer> </body></html>`;
}, "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
