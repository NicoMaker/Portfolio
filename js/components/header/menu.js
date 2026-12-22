import { HEADER } from "./config.js";

/**
 * Menu mobile (hamburger → X): il pannello scende dall'alto.
 * Si apre col pulsante; si chiude con un click su un link o sullo sfondo,
 * con Esc, oppure passando al layout desktop.
 */
export function initMenu(nav, hamburger, backdrop) {
  const isOpen = () => nav.classList.contains("open");

  // ritardo a cascata delle voci (letto dal CSS come --i)
  nav.querySelectorAll("a").forEach((a, i) => a.style.setProperty("--i", i));

  const toggle = (open, { returnFocus = false } = {}) => {
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    hamburger.setAttribute("aria-expanded", open);
    hamburger.setAttribute(
      "aria-label",
      open ? HEADER.labels.close : HEADER.labels.open,
    );
    if (!open && returnFocus) hamburger.focus({ preventScroll: true });
  };

  hamburger.addEventListener("click", () => toggle(!isOpen()));
  backdrop?.addEventListener("click", () => toggle(false));
  nav.addEventListener("click", (e) => e.target.closest("a") && toggle(false));
  addEventListener(
    "keydown",
    (e) =>
      e.key === "Escape" && isOpen() && toggle(false, { returnFocus: true }),
  );
  matchMedia(HEADER.desktopQuery).addEventListener(
    "change",
    (e) => e.matches && toggle(false),
  );
}
