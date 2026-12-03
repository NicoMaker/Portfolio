import { $ } from "../../shared/dom/selectors.js";
import { type } from "../../shared/typing/index.js";
import { LOADER } from "./config.js";

/** Avvia l'animazione del terminale nel loader. */
export const boot = () =>
  type($(LOADER.selectors.terminal), LOADER.bootParts, LOADER.typeSpeed);
