import { ext, list } from "../../../shared/dom/html.js";
import { LINK_LABEL } from "./config.js";

const logo = (d) =>
  d.logo
    ? `<img class="lg" loading="lazy" src="${d.logo}" alt="${d.istituto}">`
    : "";

/** Card istruzione: titolo, istituto, periodo, livello in vista; competenze a scomparsa. */
export const istruzioneTemplate = (d) => {
  const items = list(d.competenze);
  return {
    head: [
      logo(d),
      `<h3>${d.titolo}</h3>`,
      `<p><b>${d.istituto}</b>${d.luogo ? ` · ${d.luogo}` : ""}</p>`,
      `<div class="meta"><span class="tag">${d.periodo || ""}</span>${
        d.livello ? `<span class="tag">${d.livello}</span>` : ""
      }</div>`,
    ].join(""),
    more: items.length
      ? `<h4>Competenze acquisite</h4><ul>${items.map((a) => `<li>${a}</li>`).join("")}</ul>`
      : "",
    foot: ext(d.sito, LINK_LABEL),
  };
};
