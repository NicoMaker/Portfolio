import { COMPETENZE } from "./config.js";

/**
 * Mostra solo le prime `visible` card; un pulsante apre/chiude le altre.
 * Lo stato (aperto/chiuso) resta lo stesso quando si cambia filtro.
 */
let expanded = false;

export function collapseSkills(box) {
  const { visible, moreLabel, lessLabel } = COMPETENZE.collapse;
  const cards = [...box.children].filter((c) => c.matches(".card"));
  box.nextElementSibling?.matches(".skills-more") &&
    box.nextElementSibling.remove();
  if (cards.length <= visible) return;

  const apply = () =>
    cards.forEach((c, i) =>
      c.classList.toggle("is-extra", !expanded && i >= visible),
    );

  const wrap = document.createElement("div");
  wrap.className = "skills-more";
  wrap.innerHTML = `<button type="button"><span></span><i class="bx bx-chevron-down"></i></button>`;
  const btn = wrap.querySelector("button");
  const label = () => {
    btn.setAttribute("aria-expanded", String(expanded));
    btn.querySelector("span").textContent = expanded
      ? lessLabel
      : moreLabel.replace("{n}", cards.length);
  };

  btn.addEventListener("click", () => {
    expanded = !expanded;
    apply();
    label();
    if (!expanded)
      box.closest("section").scrollIntoView({ behavior: "smooth" });
  });

  apply();
  label();
  box.after(wrap);
}
