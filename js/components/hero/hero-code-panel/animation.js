import { sleep } from "../../../shared/utils/timing.js";

/** Scrive una riga di codice carattere per carattere. */
async function typeLine(body, line, delay, alive) {
  // segue il testo solo se l'utente non è risalito a leggere
  const follow = body.scrollHeight - body.scrollTop - body.clientHeight < 24;
  const row = document.createElement("div");
  body.append(row);
  if (follow) body.scrollTop = body.scrollHeight;

  for (const token of line) {
    if (!token.v) continue;
    const span = document.createElement("span");
    if (token.t) span.className = token.t;
    row.append(span);
    for (let c = 1; c <= token.v.length; c++) {
      span.textContent = token.v.slice(0, c);
      await sleep(delay);
      if (!alive()) return;
    }
  }
}

/** Scrive un intero file nel pannello; si ferma se `alive()` diventa falso. */
export async function typeFile(body, file, delay, alive) {
  body.innerHTML = "";
  body.scrollTop = 0;

  for (const line of file.lines) {
    await typeLine(body, line, delay, alive);
    if (!alive()) return;
  }

  body.insertAdjacentHTML("beforeend", '<span class="caret"></span>');
}
