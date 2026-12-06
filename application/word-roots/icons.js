"use strict";

const paths = {
  brand: '<path d="M12 7.1C9.6 5.4 6.4 5 3.4 6v13.1c3-1 6.2-.6 8.6 1.1 2.4-1.7 5.6-2.1 8.6-1.1V6c-3-1-6.2-.6-8.6 1.1Z"/><path d="M12 7.1v13.1M6.4 9.9c1.2-.1 2.2.1 3.2.5m-3.2 2.8c1.2-.1 2.2.1 3.2.5m4.8-3.3c1-.4 2-.6 3.2-.5m-3.2 3.8c1-.4 2-.6 3.2-.5"/>',
  book: '<path d="M12 7.3C9.5 5.5 6.3 5 3 6v13c3.3-1 6.5-.5 9 1.3 2.5-1.8 5.7-2.3 9-1.3V6c-3.3-1-6.5-.5-9 1.3Zm0 0v13"/>',
  home: '<path d="m3 10.5 9-7 9 7V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  prefixes: '<path d="M14 4h6v6m-1-5-6 6M4 7h6M7 4v6"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 16.5h5"/>',
  suffixes: '<rect x="4" y="4" width="16" height="7" rx="2"/><path d="M8 7.5h5M4 17h6m-3-3v6m7-5 5 5m1-6v6h-6"/>',
  roots: '<path d="m3 8 9-5 9 5M4 9h16M5 20h14m-12-8v5m5-5v5m5-5v5"/>',
  germanic: '<circle cx="12" cy="12" r="8.5"/><path d="m15.6 8.4-2 5.2-5.2 2 2-5.2 5.2-2Z"/>',
  sound: '<path d="M3 12h3l2-6 3 12 3-12 2 6h5"/>',
  pie: '<circle cx="12" cy="12" r="1.8"/><circle cx="5" cy="6" r="1.8"/><circle cx="19" cy="6" r="1.8"/><circle cx="5" cy="18" r="1.8"/><circle cx="19" cy="18" r="1.8"/><path d="m6.4 7.2 4.2 3.6m2.8 0 4.2-3.6m-11.2 9.6 4.2-3.6m2.8 0 4.2 3.6"/>',
  "arrow-right": '<path d="M4.5 12h14m-5.6-5.6 5.6 5.6-5.6 5.6"/>',
  "arrow-left": '<path d="M19.5 12h-14m5.6-5.6L5.5 12l5.6 5.6"/>',
  "chevron-right": '<path d="m9 6 6 6-6 6"/>',
  bookmark: '<path d="M6 5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V21l-6-4-6 4Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  search: '<circle cx="10.7" cy="10.7" r="5.7"/><path d="m15 15 4.5 4.5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  activity: '<path d="M4 19V6m0 13h16M8 15l4-4 3 1.5L20 7"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
};

window.icon = function icon(name, size = 24) {
  const path = paths[name] || paths.book;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
};

document.querySelectorAll("[data-icon]").forEach((element) => {
  element.innerHTML = window.icon(element.dataset.icon);
});
