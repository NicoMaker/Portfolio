import { $, $$ } from "../../shared/dom/selectors.js";
import { HEADER } from "./config.js";
import { initScrollSpy } from "./scrollspy.js";
import { initMenu } from "./menu.js";

/** Header: scrollspy dei link + menu mobile. */
export function initHeader() {
  const { links, nav, hamburger, backdrop } = HEADER.selectors;
  initScrollSpy($$(links));
  initMenu($(nav), $(hamburger), $(backdrop));
}
