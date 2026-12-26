const basePath = (window.location.pathname.includes('/cities/') || window.location.pathname.includes('/brand/')) ? '../' : '';

document.head.insertAdjacentHTML('beforeend', `
  <link rel="preconnect" href="https://googleapis.com">
  <link rel="preconnect" href="https://gstatic.com" crossorigin>
  <link href="https://googleapis.com" rel="stylesheet">
`);

const navbarHTML = `
  <header class="navbar">
    <div class="nav-inner">
      <a href="${basePath}index.html" class="brand">
        <img src="${basePath}images/map-pin.png" alt="" class="brand-pin">
        <span class="brand-text">hautemap</span>
      </a>

      <nav class="hm-nav">
        <div class="hm-menu">
          <button type="button" class="hm-trigger"><a href="${basePath}cities/nyc.html">New York</a></button>
          <ul class="hm-list">
            <li><a href="${basePath}cities/nyc.html">NYC Overview</a></li>
            <li class="hm-divider"><a href="${basePath}cities/nyc-evil.html">East Village</a></li>
            <li><a href="${basePath}cities/nyc-fidi.html">Financial District</a></li>
            <li><a href="${basePath}cities/nyc-flatiron.html">Flatiron</a></li>
            <li><a href="${basePath}cities/nyc-les.html">Lower East Side</a></li>
            <li><a href="${basePath}cities/nyc-lowermid.html">Lower Midtown</a></li>
            <li><a href="${basePath}cities/nyc-meatpacking.html">Meatpacking District</a></li>
            <li><a href="${basePath}cities/nyc-midtown.html">Midtown</a></li>
            <li><a href="${basePath}cities/nyc-nolita.html">Nolita - Noho</a></li>
            <li><a href="${basePath}cities/nyc-nomad.html">Nomad</a></li>
            <li><a href="${basePath}cities/nyc-soho.html">Soho</a></li>
            <li><a href="${basePath}cities/nyc-times.html">Times Square</a></li>
            <li><a href="${basePath}cities/nyc-tribeca.html">Tribeca</a></li>
            <li><a href="${basePath}cities/nyc-ues1.html">Upper East Side 1</a></li>
            <li><a href="${basePath}cities/nyc-ues2.html">Upper East Side 2</a></li>
            <li><a href="${basePath}cities/nyc-ues3.html">Upper East Side 3</a></li>
            <li><a href="${basePath}cities/nyc-uws.html">Upper West Side</a></li>
            <li><a href="${basePath}cities/nyc-bleecker.html">West Village</a></li>
            <li class="hm-divider"><a href="${basePath}cities/nyc-brooklyn.html">Cobble Hill</a></li>
            <li><a href="${basePath}cities/nyc-hoboken.html">Hoboken</a></li>
            <li><a href="${basePath}cities/nyc-williamsburg.html">Williamsburg</a></li>
            <li class="hm-divider"><a href="${basePath}cities/nyc-easthampton.html">East Hampton</a></li>
            <li><a href="${basePath}cities/nyc-princeton.html">Princeton, NJ</a></li>
            <li><a href="${basePath}cities/nyc-southampton.html">Southampton</a></li>
            <li><a href="${basePath}cities/nyc-westport.html">Westport, CT</a></li>
          </ul>
        </div>

        <div class="hm-menu">
          <button type="button" class="hm-trigger"><a href="${basePath}cities/la.html">Los Angeles</a></button>
          <ul class="hm-list">
            <li><a href="${basePath}cities/la.html">LA Overview</a></li>
            <li class="hm-divider"><a href="${basePath}cities/la-beverly.html">Beverly Hills</a></li>
            <li><a href="${basePath}cities/la-downtown.html">Downtown</a></li>
            <li><a href="${basePath}cities/la-labrea.html">La Brea</a></li>
            <li><a href="${basePath}cities/la-larchmont.html">Larchmont</a></li>
            <li><a href="${basePath}cities/la-santamonica.html">Santa Monica - Dwtn</a></li>
            <li><a href="${basePath}cities/la-montana.html">Santa Monica - Montana</a></li>
            <li><a href="${basePath}cities/la-silverlake.html">Silver Lake</a></li>
            <li><a href="${basePath}cities/la-venice.html">Venice - Abbot Kinney</a></li>
            <li><a href="${basePath}cities/la-melrose.html">WeHo - Melrose</a></li>
            <li><a href="${basePath}cities/la-robertson.html">WeHo - Robertson</a></li>
          </ul>
        </div>

        <div class="hm-menu">
          <button type="button" class="hm-trigger"><a href="${basePath}cities/la.html">Explore</a></button>
          <ul class="hm-list">
            <li><a href="${basePath}cities/london.html">London</a></li>
            <li><a href="${basePath}cities/miami.html">Miami</a></li>
            <li><a href="${basePath}cities/paris.html">Paris</a></li>
            <li><a href="${basePath}cities/sf.html">San Francisco</a></li>
            <li><a href="${basePath}cities/toronto.html">Toronto</a></li>
            <li class="hm-divider"><a href="${basePath}cities/americas.html">Americas</a></li>
            <li><a href="${basePath}cities/europe.html">Europe</a></li>
            <li><a href="${basePath}cities/asia.html">Asia</a></li>
            </ul>
        </div>
      </nav>
    </div>
  </header>
`;

document.addEventListener("DOMContentLoaded", () => {
  const navPlaceholder = document.getElementById("navbar-placeholder");
  if (navPlaceholder) {
    navPlaceholder.innerHTML = navbarHTML;
  }
});

// Click-and-drag panning + Esc key close for zoomed maps
document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll(".lightbox, .map-lightbox");
  boxes.forEach((box) => {
    let isDown = false, startX, startY, scrollLeft, scrollTop, moved = false;

    box.addEventListener("mousedown", (e) => {
      isDown = true;
      moved = false;
      box.classList.add("dragging");
      startX = e.pageX - box.offsetLeft;
      startY = e.pageY - box.offsetTop;
      scrollLeft = box.scrollLeft;
      scrollTop = box.scrollTop;
    });

    box.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - box.offsetLeft;
      const y = e.pageY - box.offsetTop;
      if (Math.abs(x - startX) > 5 || Math.abs(y - startY) > 5) moved = true;
      box.scrollLeft = scrollLeft - (x - startX);
      box.scrollTop = scrollTop - (y - startY);
    });

    box.addEventListener("mouseup", () => {
      isDown = false;
      box.classList.remove("dragging");
    });

    // Only close if it was a quick click, not a drag
    box.addEventListener("click", (e) => {
      if (moved) e.stopImmediatePropagation();
    }, true);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".lightbox.active, .map-lightbox.active")
        .forEach((el) => el.classList.remove("active"));
    }
  });
});

const footerBasePath = (window.location.pathname.includes('/cities/') || window.location.pathname.includes('/brand/')) ? '../' : '';

const footerHTML = `
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-left">
        <span class="footer-tagline">shop 'til that market drops!</span>
        <span class="footer-brand">hautemap&reg;</span>
      </div>

      <div class="footer-right">
        <a href="#top">↑ BACK TO TOP</a>
        <a href="${footerBasePath}about.html">ABOUT | CONTACT</a>
        <a href="${footerBasePath}brands.html">BRAND LIST</a>
      </div>
    </div>
  </footer>
`;

document.addEventListener("DOMContentLoaded", () => {
  const footerPlaceholder = document.getElementById("footer-placeholder");
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = footerHTML;
  }
});

const keyBasePath = (window.location.pathname.includes('/cities/') || window.location.pathname.includes('/brand/')) ? '../' : '';

const mapKeyHTML = `
  <div class="map-key-bar">
    <div class="key-item"><img src="${keyBasePath}images/cloth.png" alt=""><span>clothing</span></div>
    <div class="key-item"><img src="${keyBasePath}images/cos.png" alt=""><span>cosmetics / beauty</span></div>
    <div class="key-item"><img src="${keyBasePath}images/plus.png" alt=""><span>accessories / shoes</span></div>
    <div class="key-item"><img src="${keyBasePath}images/dolla.png" alt=""><span>jewelry / luxe</span></div>
    <div class="key-item"><img src="${keyBasePath}images/furn.png" alt=""><span>furniture / interiors</span></div>
    <div class="key-item"><img src="${keyBasePath}images/vint.png" alt=""><span>vintage clothing</span></div>
    <div class="key-item"><img src="${keyBasePath}images/heart.png" alt=""><span>intimates / underwear</span></div>
    <div class="key-item"><img src="${keyBasePath}images/ast.png" alt=""><span>other</span></div>
  </div>
`;

document.addEventListener("DOMContentLoaded", () => {
  const keyPlaceholder = document.getElementById("map-key-placeholder");
  if (keyPlaceholder) {
    keyPlaceholder.innerHTML = mapKeyHTML;
  }
});

const noteHTML = `
  <details class="community-note">
    <summary>The fine print:</summary>
    <p>The only constant in retail is musical chairs. Like a bad ex lover, stores are always ghosting you, vanishing in the middle of the night, and popping up two blocks over when you least expect it. Consider this a quarterly field report rather than a live stock ticker. If a boutique evaporated overnight to make room for another pilates studio, drop us a line. Otherwise, take it as part of the neighborhood's charm and keep walking.</p>
  </details>
`;

document.addEventListener("DOMContentLoaded", () => {
  const notePlaceholder = document.getElementById("note-placeholder");
  if (notePlaceholder) {
    notePlaceholder.innerHTML = noteHTML;
  }
});
