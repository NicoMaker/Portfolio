import { ext } from "../../../shared/dom/html.js";
import { LINK_LABEL } from "./config.js";

/** Card lingua: bandiera, nome, livello (niente dettagli da nascondere). */
export const lingueTemplate = (d) => ({
  head: [
    `<img class="flag" loading="lazy" src="${d.immagine}" alt="${d.lingua}">`,
    `<h3>${d.lingua}</h3>`,
    `<span class="tag">${d.livello}</span>`,
  ].join(""),
  foot: ext(d.link, LINK_LABEL),
});
