import { sleep } from "../../shared/utils/timing.js";
import { LOADER } from "./config.js";

export { boot } from "./boot.js";
export { initLogoReplay } from "./replay.js";

/** Segnala che i dati sono pronti e attende la chiusura dell'intro. */
export async function hideLoader(intro) {
  intro.ready();
  await intro.closed;
  await sleep(LOADER.exitTime / 2);
}
