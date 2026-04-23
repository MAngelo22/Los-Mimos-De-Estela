import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, b as createAstro } from './astro/server_Bc7B5g42.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';
/* empty css                         */

const $$Astro = createAstro();
const $$ProductCard = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ProductCard;
  const { title, price, image, description, category = "Otros" } = Astro2.props;
  const whatsappNumber = "34600000000";
  const emailAddress = "losmimosdeestela@gmail.com";
  const formattedPrice = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR"
  }).format(price);
  const fallbackLetter = title.slice(0, 1).toUpperCase() || "M";
  return renderTemplate`${maybeRenderHead()}<article class="product-card"${addAttribute(title, "data-title")}${addAttribute(price, "data-price")}${addAttribute(category, "data-category")}${addAttribute(whatsappNumber, "data-whatsapp")}${addAttribute(emailAddress, "data-email")} data-astro-cid-tjdfhdqb> <div class="media-wrap" data-astro-cid-tjdfhdqb> ${image ? renderTemplate`<img${addAttribute(image, "src")}${addAttribute(title, "alt")} loading="lazy" data-astro-cid-tjdfhdqb>` : renderTemplate`<div class="image-fallback" aria-hidden="true" data-astro-cid-tjdfhdqb> <span data-astro-cid-tjdfhdqb>${fallbackLetter}</span> </div>`} <div class="media-top" data-astro-cid-tjdfhdqb> <span class="category-badge" data-astro-cid-tjdfhdqb>${category}</span> <span class="handmade-badge" data-astro-cid-tjdfhdqb>Hecho a mano</span> </div> </div> <div class="product-info" data-astro-cid-tjdfhdqb> <div class="title-row" data-astro-cid-tjdfhdqb> <h3 data-astro-cid-tjdfhdqb>${title}</h3> <p class="price" data-astro-cid-tjdfhdqb>${formattedPrice}</p> </div> <p class="description" data-astro-cid-tjdfhdqb>${description}</p> <p class="micro-copy" data-astro-cid-tjdfhdqb>Compra directa por WhatsApp o email, sin carrito complicado.</p> <div class="actions" data-astro-cid-tjdfhdqb> <button class="order-btn whatsapp-btn" data-order-whatsapp data-astro-cid-tjdfhdqb>
Reservar por WhatsApp
</button> <button class="order-btn mail-btn" data-order-email data-astro-cid-tjdfhdqb>
Solicitar por email
</button> </div> </div> </article>  `;
}, "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/components/ProductCard.astro", void 0);

export { $$ProductCard as $ };
