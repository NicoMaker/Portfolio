import { ext } from "../../../shared/dom/html.js";
import { LINK_LABELS } from "./config.js";

/** Card sito web: anteprima, nome, link sempre visibili. */
export const sitiWebTemplate = (d) => ({
  head: [
    `<img class="cover" loading="lazy" src="${d.immagine}" alt="${d.nome}">`,
    `<h3>${d.nome}</h3>`,
  ].join(""),
  foot:
    ext(d.link, LINK_LABELS.visit) +
    ext(d.codice, LINK_LABELS.code, "bx-link-external"),
});
