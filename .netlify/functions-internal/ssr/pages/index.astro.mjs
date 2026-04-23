import { c as createComponent, r as renderTemplate, d as renderComponent, m as maybeRenderHead } from '../chunks/astro/server_Bc7B5g42.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$Layout } from '../chunks/Layout_a8ytdeed.mjs';
import { $ as $$ProductCard } from '../chunks/ProductCard_CA2TmC0b.mjs';
import { e as getProducts, g as getProductGroups } from '../chunks/supabase_CyXHK8RW.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const [allProducts, productGroups] = await Promise.all([
    getProducts(),
    getProductGroups()
  ]);
  const featuredProducts = allProducts.slice(0, 4);
  const totalProducts = allProducts.length;
  function getGroupDescription(groupName) {
    const normalized = groupName.toLocaleLowerCase("es-ES");
    if (normalized.includes("pendiente")) {
      return "Piezas ligeras y con mucha personalidad para regalar o llevar cada dia.";
    }
    if (normalized.includes("collar")) {
      return "Detalles delicados que elevan un look y guardan un recuerdo bonito.";
    }
    if (normalized.includes("pulsera")) {
      return "Disenos para regalar, combinar colores o crear una pieza con significado.";
    }
    if (normalized.includes("llavero")) {
      return "Pequenos mimos para agradecer, sorprender o tener un detalle especial.";
    }
    return `Coleccion artesanal de ${groupName.toLocaleLowerCase("es-ES")} preparada para lucir bien en el escaparate y vender con un pedido directo.`;
  }
  const categoryHighlights = productGroups.map((groupName) => ({
    name: groupName,
    description: getGroupDescription(groupName),
    count: allProducts.filter((product) => product.category === groupName).length
  }));
  const sellingPoints = [
    {
      title: "Hecho a mano, una a una",
      description: "Cada pieza se prepara con cuidado, sin sensacion de fabrica ni produccion en cadena."
    },
    {
      title: "Personalizacion real",
      description: "Color, estilo, idea, regalo o recuerdo: ajustamos el detalle a lo que imaginas."
    },
    {
      title: "Compra directa y cercana",
      description: "Nada de pasos frios. Hablas directamente con Estela para resolver dudas y cerrar el pedido."
    }
  ];
  const processSteps = [
    {
      title: "Descubre o inspira",
      description: "Explora el catalogo o cuentanos tu idea si quieres algo mas personal."
    },
    {
      title: "Define colores y estilo",
      description: "Ajustamos materiales, tonos, acabado y presupuesto contigo."
    },
    {
      title: "Haz tu pedido directo",
      description: "Lo cierras por WhatsApp o email de forma sencilla y sin fricciones."
    }
  ];
  const occasions = [
    "Cumpleanos y regalos con historia",
    "Detalles para invitadas, amigas o familia",
    "Recuerdos para comuniones, bodas o eventos",
    "Caprichos bonitos para el dia a dia"
  ];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Los mimos de Estela - Artesania hecha para regalar y enamorar", "data-astro-cid-j7pv25f6": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="hero" data-astro-cid-j7pv25f6> <div class="hero-copy" data-astro-cid-j7pv25f6> <p class="hero-eyebrow" data-astro-cid-j7pv25f6>Taller artesanal y encargos personalizados</p> <h1 data-astro-cid-j7pv25f6>Joyitas y detalles hechos a mano para regalar algo con alma</h1> <p class="hero-text" data-astro-cid-j7pv25f6>
Mimos de Estela convierte ideas bonitas en piezas artesanales que se sienten cercanas,
        cuidadas y especiales. Aqui no vienes a comprar algo generico: vienes a encontrar un
        detalle con intencion.
</p> <div class="hero-metrics" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <strong data-astro-cid-j7pv25f6>${totalProducts || "Catalogo vivo"}</strong> <span data-astro-cid-j7pv25f6>${totalProducts ? "productos en escaparate" : "listo para seguir creciendo"}</span> </div> <div data-astro-cid-j7pv25f6> <strong data-astro-cid-j7pv25f6>${productGroups.length || "Grupos libres"}</strong> <span data-astro-cid-j7pv25f6>${productGroups.length ? "grupos de producto disponibles" : "puedes crear tus propias categorias"}</span> </div> <div data-astro-cid-j7pv25f6> <strong data-astro-cid-j7pv25f6>Pedido directo</strong> <span data-astro-cid-j7pv25f6>contacto por WhatsApp o email</span> </div> </div> <div class="hero-actions" data-astro-cid-j7pv25f6> <a href="/productos" class="hero-btn" data-astro-cid-j7pv25f6>Ver catalogo</a> <a href="/contacto" class="hero-btn secondary" data-astro-cid-j7pv25f6>Quiero un encargo</a> </div> </div> <aside class="hero-card" data-astro-cid-j7pv25f6> <p class="card-kicker" data-astro-cid-j7pv25f6>Pensado para regalar bonito</p> <h2 data-astro-cid-j7pv25f6>Un taller pequeno con una atencion muy cercana</h2> <p data-astro-cid-j7pv25f6>
Si tienes una fecha especial o una idea en mente, podemos adaptarla a tu estilo para que
        no sea solo un producto: sea un recuerdo.
</p> <ul data-astro-cid-j7pv25f6> ${occasions.map((item) => renderTemplate`<li data-astro-cid-j7pv25f6>${item}</li>`)} </ul> <a href="/contacto" data-astro-cid-j7pv25f6>Hablar con Estela</a> </aside> </section> <section class="selling-points" data-astro-cid-j7pv25f6> ${sellingPoints.map((point) => renderTemplate`<article data-astro-cid-j7pv25f6> <h3 data-astro-cid-j7pv25f6>${point.title}</h3> <p data-astro-cid-j7pv25f6>${point.description}</p> </article>`)} </section> <section class="categories" data-astro-cid-j7pv25f6> <div class="section-head" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <p class="eyebrow" data-astro-cid-j7pv25f6>Colecciones</p> <h2 data-astro-cid-j7pv25f6>Que puedes encontrar en Mimos de Estela</h2> </div> <a href="/productos" data-astro-cid-j7pv25f6>Ir al catalogo completo</a> </div> <div class="category-grid" data-astro-cid-j7pv25f6> ${categoryHighlights.map((category) => renderTemplate`<article class="category-card" data-astro-cid-j7pv25f6> <div class="category-top" data-astro-cid-j7pv25f6> <h3 data-astro-cid-j7pv25f6>${category.name}</h3> <span data-astro-cid-j7pv25f6>${category.count || "A medida"}</span> </div> <p data-astro-cid-j7pv25f6>${category.description}</p> </article>`)} </div> </section> <section class="featured" data-astro-cid-j7pv25f6> <div class="section-head" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <p class="eyebrow" data-astro-cid-j7pv25f6>Escaparate</p> <h2 data-astro-cid-j7pv25f6>Productos destacados</h2> </div> <a href="/productos" data-astro-cid-j7pv25f6>Ver todos</a> </div> ${featuredProducts.length ? renderTemplate`<div class="products-grid" data-astro-cid-j7pv25f6> ${featuredProducts.map((product) => renderTemplate`${renderComponent($$result2, "ProductCard", $$ProductCard, { ...product, "data-astro-cid-j7pv25f6": true })}`)} </div>` : renderTemplate`<div class="empty-showcase" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <h3 data-astro-cid-j7pv25f6>El escaparate esta listo para llenarse de piezas bonitas</h3> <p data-astro-cid-j7pv25f6>
La estructura ya esta preparada para mostrar productos y recibir pedidos. En cuanto
              cargues las primeras fotos desde el panel admin, apareceran aqui.
</p> </div> <a href="/contacto" data-astro-cid-j7pv25f6>Mientras tanto, pedir un encargo</a> </div>`} </section> <section class="process" data-astro-cid-j7pv25f6> <div class="section-head narrow" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <p class="eyebrow" data-astro-cid-j7pv25f6>Como funciona</p> <h2 data-astro-cid-j7pv25f6>Comprar o encargar es muy sencillo</h2> </div> </div> <div class="process-grid" data-astro-cid-j7pv25f6> ${processSteps.map((step, index) => renderTemplate`<article class="process-card" data-astro-cid-j7pv25f6> <span data-astro-cid-j7pv25f6>${`0${index + 1}`}</span> <h3 data-astro-cid-j7pv25f6>${step.title}</h3> <p data-astro-cid-j7pv25f6>${step.description}</p> </article>`)} </div> </section> <section class="custom-cta" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <p class="eyebrow" data-astro-cid-j7pv25f6>Regalos con intencion</p> <h2 data-astro-cid-j7pv25f6>Si no encuentras exactamente lo que imaginas, lo creamos contigo</h2> <p data-astro-cid-j7pv25f6>
Cuentanos estilo, colores, ocasion o idea general y te ayudamos a aterrizarla en una pieza
        artesanal que encaje contigo o con la persona a la que quieres sorprender.
</p> </div> <div class="cta-actions" data-astro-cid-j7pv25f6> <a href="/contacto" class="cta-primary" data-astro-cid-j7pv25f6>Encargar una pieza</a> <a href="/productos" class="cta-secondary" data-astro-cid-j7pv25f6>Seguir viendo productos</a> </div> </section> ` })} `;
}, "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/pages/index.astro", void 0);

const $$file = "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
