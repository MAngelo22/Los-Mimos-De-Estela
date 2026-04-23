import { c as createComponent, r as renderTemplate, d as renderComponent, m as maybeRenderHead, F as Fragment, a as addAttribute } from '../chunks/astro/server_Bc7B5g42.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$Layout } from '../chunks/Layout_a8ytdeed.mjs';
import { $ as $$ProductCard } from '../chunks/ProductCard_CA2TmC0b.mjs';
import { e as getProducts, g as getProductGroups } from '../chunks/supabase_CyXHK8RW.mjs';
/* empty css                                     */
export { renderers } from '../renderers.mjs';

const $$Productos = createComponent(async ($$result, $$props, $$slots) => {
  const [products, productGroups] = await Promise.all([
    getProducts(),
    getProductGroups()
  ]);
  const totalProducts = products.length;
  function getGroupDescription(groupName) {
    const normalized = groupName.toLocaleLowerCase("es-ES");
    if (normalized.includes("pendiente")) {
      return "Detalles ligeros y con personalidad para regalo o para darte un mimo.";
    }
    if (normalized.includes("collar")) {
      return "Piezas delicadas para completar un look o guardar un recuerdo.";
    }
    if (normalized.includes("pulsera")) {
      return "Ideales para combinar, regalar o personalizar con significado.";
    }
    if (normalized.includes("llavero")) {
      return "Pequenos detalles artesanales para agradecer o sorprender.";
    }
    return `Piezas del grupo ${groupName.toLocaleLowerCase("es-ES")} listas para mostrarse y venderse con contacto directo.`;
  }
  const categoryStats = productGroups.map((groupName) => ({
    name: groupName,
    count: products.filter((product) => product.category === groupName).length,
    description: getGroupDescription(groupName)
  }));
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Productos - Los mimos de Estela", "data-astro-cid-w4fcemaa": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="products-page" data-astro-cid-w4fcemaa> <header class="products-header" data-astro-cid-w4fcemaa> <div data-astro-cid-w4fcemaa> <p class="eyebrow" data-astro-cid-w4fcemaa>Catalogo artesanal</p> <h1 data-astro-cid-w4fcemaa>Productos para regalar, sorprender o darte un capricho bonito</h1> <p data-astro-cid-w4fcemaa>
Filtra por grupo y pide directamente por WhatsApp o email desde cada ficha. Si no ves
          justo lo que imaginas, puedes encargarnos una version personalizada.
</p> </div> <aside class="header-side" data-astro-cid-w4fcemaa> <div data-astro-cid-w4fcemaa> <strong data-astro-cid-w4fcemaa>${totalProducts || "Catalogo abierto"}</strong> <span data-astro-cid-w4fcemaa>${totalProducts ? "piezas disponibles en web" : "listo para nuevos productos"}</span> </div> <a class="contact-link" href="/contacto" data-astro-cid-w4fcemaa>Encargos personalizados</a> </aside> </header> <div class="category-summary" data-astro-cid-w4fcemaa> ${categoryStats.map((category) => renderTemplate`<article class="summary-card" data-astro-cid-w4fcemaa> <div class="summary-top" data-astro-cid-w4fcemaa> <h2 data-astro-cid-w4fcemaa>${category.name}</h2> <span data-astro-cid-w4fcemaa>${category.count}</span> </div> <p data-astro-cid-w4fcemaa>${category.description}</p> </article>`)} </div> ${products.length ? renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-w4fcemaa": true }, { "default": ($$result3) => renderTemplate` <div class="filters" id="filters" data-astro-cid-w4fcemaa> <button type="button" class="filter-btn active" data-category="Todos" data-astro-cid-w4fcemaa>Todos</button> ${productGroups.map((groupName) => renderTemplate`<button type="button" class="filter-btn"${addAttribute(groupName, "data-category")} data-astro-cid-w4fcemaa>${groupName}</button>`)} </div> <div class="products-grid" id="products-grid" data-astro-cid-w4fcemaa> ${products.map((product) => renderTemplate`${renderComponent($$result3, "ProductCard", $$ProductCard, { ...product, "data-astro-cid-w4fcemaa": true })}`)} </div> ` })}` : renderTemplate`<div class="empty-state" data-astro-cid-w4fcemaa> <div data-astro-cid-w4fcemaa> <h2 data-astro-cid-w4fcemaa>El escaparate esta preparado para recibir nuevas piezas</h2> <p data-astro-cid-w4fcemaa>
Todavia no hay productos publicados, pero la web ya esta lista para vender en cuanto
              subas fotos y fichas desde el panel de administracion.
</p> </div> <a href="/contacto" data-astro-cid-w4fcemaa>Solicitar un encargo personalizado</a> </div>`} </section> ` })}  `;
}, "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/pages/productos.astro", void 0);

const $$file = "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/pages/productos.astro";
const $$url = "/productos";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Productos,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
