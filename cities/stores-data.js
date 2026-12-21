const storeBasePath = window.location.pathname.includes('/cities/') ? '../' : '';

const STORES_DB = {
  "nyc-soho": {
    "Mercer Street": [
      ["cloth", "40", "Ganni"],
      ["cloth", "92", "A.P.C."]
    ],
    "Crosby Street": [
      ["cloth", "01", "Maison Margiela"]
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("address-book");
  if (!box) return;
  const data = STORES_DB[box.dataset.hood];
  if (!data) return;

  let jump = '<div class="street-nav"><span class="street-nav-label">JUMP TO STREET:</span>';
  let grid = '<div class="street-grid">';

  for (const [street, list] of Object.entries(data)) {
    const id = street.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    jump += `<a href="#${id}">${street}</a>`;
    grid += `<div class="street-block" id="${id}"><h3>${street}</h3><ul class="store-list">`;
    list.forEach(([tag, num, name, note = ""]) => {
      grid += `<li><span class="tag-left"><img src="${storeBasePath}images/${tag}.png" alt=""></span><span class="num">${num}</span><span class="store">${name}</span><span class="tag-right">${note}</span></li>`;
    });
    grid += `</ul></div>`;
  }
  box.innerHTML = jump + '</div>' + grid + '</div>';
});

const STORES_DB = {
  "nyc-soho": {
    "Broadway": [
      ["furn", "451", "CB2"],
      ["cloth", "475", "Skims"]
    ]
  }
};