/**
 * Card a due livelli:
 *  - head   : sempre visibile (titolo, logo, tag)
 *  - more   : dettagli, visibili solo a card aperta
 *  - foot   : link; resta sempre visibile insieme al pulsante apri/chiudi
 * Senza `more` la card non ha il pulsante.
 */
export const card = ({ head, more = "", foot = "" }) => {
  const toggle = more
    ? `<button type="button" class="toggle" aria-expanded="false"><span>Dettagli</span><i class="bx bx-chevron-down"></i></button>`
    : "";
  return `<article class="card reveal">
    <div class="card-head">${head}</div>
    ${more ? `<div class="card-more"><div class="card-more-in">${more}</div></div>` : ""}
    <div class="card-foot"><div class="links">${foot}</div>${toggle}</div>
  </article>`;
};

/** Delegation: un solo listener per griglia gestisce apertura/chiusura. */
export function bindToggles(root) {
  if (root.dataset.toggles) return;
  root.dataset.toggles = "1";
  root.addEventListener("click", (e) => {
    const btn = e.target.closest(".toggle");
    if (!btn) return;
    const c = btn.closest(".card");
    const open = c.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.querySelector("span").textContent = open ? "Chiudi" : "Dettagli";
  });
}
