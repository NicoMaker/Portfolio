import { ext } from "../../../shared/dom/html.js";
import { COMPETENZE } from "./config.js";

/** Card competenza: logo, nome, categoria in vista; descrizione a scomparsa. */
export const competenzeTemplate = (s, category) => ({
  head: [
    `<img loading="lazy" src="${s.immagine}" alt="" onerror="this.remove()">`,
    `<h3>${s.nome}</h3>`,
    `<span class="tag">${category}</span>`,
  ].join(""),
  more: s.descrizione ? `<p>${s.descrizione}</p>` : "",
  foot: ext(s.link, COMPETENZE.linkLabel),
});
