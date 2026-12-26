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