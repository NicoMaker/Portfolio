/** HTML di un singolo contatto (icona, nome e dato); i link http si aprono in una nuova scheda. */
export const socialTemplate = (s) =>
  `<a href="${s.url}" title="${s.title}" ${
    s.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""
  }><span class="ico"><img loading="lazy" src="${s.icon}" alt=""></span><span class="info"><b>${s.name}</b><span class="notranslate" translate="no">${s.value}</span></span></a>`;
