import { reveal } from "./shared/reveal/index.js";
import { boot, hideLoader } from "./components/loader/index.js";
import {
  initUiComponents,
  initDataComponents,
  initFormComponents,
} from "./components.js";

/* Sequenza di avvio: intro -> UI -> dati -> form -> intro al 100% */
const intro = boot();

initUiComponents();
reveal(document);

await initDataComponents();
initFormComponents();
await hideLoader(intro);
