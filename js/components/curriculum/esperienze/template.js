import { ext, list } from "../../../shared/dom/html.js";
import { LINK_LABEL } from "./config.js";

const logo = (d) =>
  d.logo
    ? `<img class="lg" loading="lazy" src="${d.logo}" alt="${d.azienda}">`
    : "";

/** Card esperienza: ruolo, azienda, periodo in vista; attività a scomparsa. */
export const esperienzeTemplate = (d) => {
  const items = list(d.attivita);
  return {
    head: [
      logo(d),
      `<h3>${d.ruolo}</h3>`,
      `<p><b>${d.azienda}</b>${d.luogo ? ` · ${d.luogo}` : ""}</p>`,
      `<div class="meta"><span class="tag">${d.periodo || ""}</span></div>`,
    ].join(""),
    more: items.length
      ? `<h4>Attività</h4><ul>${items.map((a) => `<li>${a}</li>`).join("")}</ul>`
      : "",
    foot: ext(d.sito, LINK_LABEL),
  };
};
