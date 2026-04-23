import { c as createComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, d as renderComponent } from '../chunks/astro/server_Bc7B5g42.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$Layout } from '../chunks/Layout_a8ytdeed.mjs';
import 'clsx';
/* empty css                                    */
import { g as getSiteSettings } from '../chunks/siteSettings_Dz79H2VV.mjs';
export { renderers } from '../renderers.mjs';

const $$ContactForm = createComponent(async ($$result, $$props, $$slots) => {
  const whatsappNumber = "34600000000";
  const emailAddress = "losmimosdeestela@gmail.com";
  return renderTemplate`${maybeRenderHead()}<form class="contact-form" id="contactForm"${addAttribute(whatsappNumber, "data-whatsapp")}${addAttribute(emailAddress, "data-email")} data-astro-cid-svshx33u> <div class="form-grid" data-astro-cid-svshx33u> <div class="form-group" data-astro-cid-svshx33u> <label for="name" data-astro-cid-svshx33u>Nombre</label> <input type="text" id="name" name="name" placeholder="Tu nombre" required data-astro-cid-svshx33u> </div> <div class="form-group" data-astro-cid-svshx33u> <label for="email" data-astro-cid-svshx33u>Tu email</label> <input type="email" id="email" name="email" placeholder="tu@email.com" required data-astro-cid-svshx33u> </div> </div> <div class="form-grid" data-astro-cid-svshx33u> <div class="form-group" data-astro-cid-svshx33u> <label for="product" data-astro-cid-svshx33u>Producto o idea</label> <input type="text" id="product" name="product" placeholder="Ej: pendientes flor seca en tonos verde salvia" data-astro-cid-svshx33u> </div> <div class="form-group" data-astro-cid-svshx33u> <label for="occasion" data-astro-cid-svshx33u>Para que ocasion es</label> <select id="occasion" name="occasion" data-astro-cid-svshx33u> <option value="" data-astro-cid-svshx33u>Selecciona una opcion</option> <option value="Regalo" data-astro-cid-svshx33u>Regalo</option> <option value="Evento especial" data-astro-cid-svshx33u>Evento especial</option> <option value="Capricho personal" data-astro-cid-svshx33u>Capricho personal</option> <option value="Otro" data-astro-cid-svshx33u>Otro</option> </select> </div> </div> <div class="form-group" data-astro-cid-svshx33u> <label for="message" data-astro-cid-svshx33u>Mensaje</label> <textarea id="message" name="message" rows="6" placeholder="Cuéntanos colores, estilo, cantidad o cualquier detalle que quieras incluir." required data-astro-cid-svshx33u></textarea> </div> <div class="note-grid" data-astro-cid-svshx33u> <div data-astro-cid-svshx33u> <strong data-astro-cid-svshx33u>Cuanto mas detalle, mejor</strong> <p data-astro-cid-svshx33u>Si tienes foto de referencia, puedes enviarla despues por WhatsApp o email.</p> </div> <div data-astro-cid-svshx33u> <strong data-astro-cid-svshx33u>Sin compromiso</strong> <p data-astro-cid-svshx33u>Te respondemos con una propuesta y decides con calma si quieres seguir adelante.</p> </div> </div> <div class="form-actions" data-astro-cid-svshx33u> <button type="button" id="sendWhatsapp" class="btn-whatsapp" data-astro-cid-svshx33u>Enviar por WhatsApp</button> <button type="button" id="sendEmail" class="btn-email" data-astro-cid-svshx33u>Enviar por Email</button> </div> <p class="help" data-astro-cid-svshx33u>Se abrira tu app de WhatsApp o correo con el mensaje preparado.</p> </form>  `;
}, "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/components/ContactForm.astro", void 0);

const $$Contacto = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const whatsappNumber = settings.whatsappNumber;
  const emailAddress = settings.contactEmail;
  const ideas = [
    "Pendientes con una combinacion concreta de color o acabado",
    "Pulseras y detalles con nombres, fechas o significado personal",
    "Regalos para cumpleanos, comuniones, bodas o agradecimientos",
    "Piezas inspiradas en una foto, una referencia o una idea general"
  ];
  const tips = [
    "Tipo de pieza que buscas",
    "Colores, estilo o materiales que te gustan",
    "Cantidad aproximada si es para evento o regalo",
    "Fecha en la que te gustaria tenerlo listo"
  ];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Contacto - Los mimos de Estela", "data-astro-cid-2mxdoeuz": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="contact-page" data-astro-cid-2mxdoeuz> <header class="contact-header" data-astro-cid-2mxdoeuz> <div data-astro-cid-2mxdoeuz> <p class="eyebrow" data-astro-cid-2mxdoeuz>Contacto directo</p> <h1 data-astro-cid-2mxdoeuz>Cuentame tu idea y la convertimos en un detalle bonito</h1> <p data-astro-cid-2mxdoeuz>
Si quieres un producto del catalogo o un encargo mas personal, escribenos y te
          responderemos con una propuesta clara para que todo sea facil desde el principio.
</p> </div> <div class="quick-actions" data-astro-cid-2mxdoeuz> <a id="quickWhatsapp"${addAttribute(`https://wa.me/${whatsappNumber}`, "href")} target="_blank" rel="noreferrer" data-astro-cid-2mxdoeuz>
WhatsApp
</a> <a id="quickEmail"${addAttribute(`mailto:${emailAddress}`, "href")} data-astro-cid-2mxdoeuz>Email</a> </div> </header> <div class="cards" data-astro-cid-2mxdoeuz> <article class="card" data-astro-cid-2mxdoeuz> <h2 data-astro-cid-2mxdoeuz>Que puedes pedir</h2> <ul data-astro-cid-2mxdoeuz> ${ideas.map((item) => renderTemplate`<li data-astro-cid-2mxdoeuz>${item}</li>`)} </ul> </article> <article class="card emphasis" data-astro-cid-2mxdoeuz> <h2 data-astro-cid-2mxdoeuz>Para prepararte una propuesta mejor</h2> <p data-astro-cid-2mxdoeuz>Si incluyes esta informacion, afinaremos mucho mas rapido:</p> <ul data-astro-cid-2mxdoeuz> ${tips.map((item) => renderTemplate`<li data-astro-cid-2mxdoeuz>${item}</li>`)} </ul> </article> </div> <section class="form-section" data-astro-cid-2mxdoeuz> <div class="form-copy" data-astro-cid-2mxdoeuz> <p class="eyebrow" data-astro-cid-2mxdoeuz>Encargos y consultas</p> <h2 data-astro-cid-2mxdoeuz>Escribenos sin compromiso</h2> <p data-astro-cid-2mxdoeuz>
Puedes usar el formulario para dejar el mensaje preparado y enviarlo por el canal que te
          resulte mas comodo. Si ya tienes fotos de referencia, luego puedes adjuntarlas en la
          conversacion.
</p> </div> ${renderComponent($$result2, "ContactForm", $$ContactForm, { "data-astro-cid-2mxdoeuz": true })} </section> </section> ` })}  `;
}, "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/pages/contacto.astro", void 0);

const $$file = "C:/Users/Miguel/Desktop/Workspace/Mimos de Estela/Los-Mimos-De-Estela/src/pages/contacto.astro";
const $$url = "/contacto";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Contacto,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
