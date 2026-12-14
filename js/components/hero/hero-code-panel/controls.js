import { CODE_PANEL } from "./config.js";

/** Crea una scheda per ogni file; restituisce la funzione che evidenzia quella attiva. */
export function createTabs(box, files, onPick) {
  const tabs = files.map((file, i) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.role = "tab";
    tab.tabIndex = -1;
    tab.textContent = file.name;
    tab.addEventListener("click", () => onPick(i));
    box.append(tab);
    return tab;
  });

  return (active) => {
    const hadFocus = tabs.includes(document.activeElement);
    tabs.forEach((t, i) => {
      t.setAttribute("aria-selected", i === active);
      t.tabIndex = i === active ? 0 : -1;
    });
    const tab = tabs[active];
    if (hadFocus) tab.focus({ preventScroll: true });
    // scorre solo la barra delle schede, mai la pagina
    box.scrollTo({
      left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  };
}

/**
 * Frecce (con il mouse sopra o il pannello selezionato): ← → cambiano file,
 * ↑ ↓ scorrono il codice. A mano: trascinamento laterale = file, verticale = scorre.
 */
export function bindControls(panel, body, onStep) {
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const focused = panel.contains(document.activeElement);
    const typing = e.target.closest?.("input, textarea, select");
    if (typing || !(focused || panel.matches(":hover"))) return;

    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    const scroll = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (step) onStep(step);
    // su/giù solo se il file è più lungo del riquadro, altrimenti scorre la pagina
    else if (scroll && body.scrollHeight > body.clientHeight)
      body.scrollTop += scroll * CODE_PANEL.scrollStep;
    else return;
    e.preventDefault();
  });

  let start = null;
  body.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    start = { x: e.clientX, y: e.clientY, top: body.scrollTop };
    if (e.pointerType === "mouse") {
      e.preventDefault();
      panel.focus({ preventScroll: true });
      body.setPointerCapture(e.pointerId);
      body.classList.add("dragging");
    }
  });
  // col mouse il verticale va gestito qui; col dito ci pensa il browser
  body.addEventListener("pointermove", (e) => {
    if (start && e.pointerType === "mouse")
      body.scrollTop = start.top - (e.clientY - start.y);
  });
  const end = (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    body.classList.remove("dragging");
    if (
      e.type === "pointerup" &&
      Math.abs(dx) >= CODE_PANEL.swipeMin &&
      Math.abs(dx) > Math.abs(dy)
    )
      onStep(dx < 0 ? 1 : -1);
  };
  body.addEventListener("pointerup", end);
  body.addEventListener("pointercancel", end);
}
