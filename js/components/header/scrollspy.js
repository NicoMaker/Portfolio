import { $, $$ } from "../../shared/dom/selectors.js";
import { HEADER } from "./config.js";

/** Evidenzia nel menu il link della sezione visibile e aggiorna l'hash dell'URL. */
export function initScrollSpy(links) {
  const sections = [...$$(HEADER.selectors.sections)];
  let current;

  const activeSection = () => {
    // in cima alla pagina è sempre Home, anche se lo schermo è molto alto
    if (scrollY < HEADER.topOffset) return sections[0];
    // in fondo è sempre l'ultima, anche se non arriva alla linea di attivazione
    const end = document.documentElement.scrollHeight - 2;
    if (scrollY + innerHeight >= end) return sections.at(-1);
    // altrimenti l'ultima sezione che ha superato la linea di attivazione
    const line = Math.min(innerHeight * HEADER.spyLine, HEADER.spyMax);
    return (
      sections.findLast((s) => s.getBoundingClientRect().top <= line) ??
      sections[0]
    );
  };

  const update = () => {
    const { id } = activeSection();
    if (id === current) return;
    current = id;
    links.forEach((a) => a.classList.toggle("on", a.hash === "#" + id));
    history.replaceState(null, "", "#" + id);
  };

  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  // le sezioni crescono quando arrivano i dati dai JSON
  new ResizeObserver(update).observe($("main"));
  update();
}
