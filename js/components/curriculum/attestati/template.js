import { ext } from "../../../shared/dom/html.js";
import { LINK_LABEL } from "./config.js";

/** Card attestato: titolo + ente in vista, descrizione a scomparsa. */
export const attestatiTemplate = (d) => ({
  head: [
    `<i class="bx bx-medal ico"></i>`,
    `<h3>${d.titolo}</h3>`,
    d.ente ? `<span class="tag">${d.ente}</span>` : "",
  ].join(""),
  more: d.descrizione ? `<p>${d.descrizione}</p>` : "",
  foot: ext(d.link, LINK_LABEL),
});
