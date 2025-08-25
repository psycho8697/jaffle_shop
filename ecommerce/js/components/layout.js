export function renderHeader(cartCount = 0) {
  const header = document.getElementById("site-header");
  if (!header) return;
  header.className = "site-header";
  header.innerHTML = `
    <div class="container header-inner">
      <a class="logo" href="/index.html" aria-label="ShopEasy home">
        <strong>ShopEasy</strong>
      </a>
      <nav class="nav">
        <a href="/products.html">Products</a>
        <a href="/cart.html" class="cart-pill" id="cartLink">Cart <span id="cartCount">${cartCount}</span></a>
      </nav>
    </div>
  `;
}

export function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.className = "site-footer";
  const year = new Date().getFullYear();
  footer.innerHTML = `<div class="container">© ${year} ShopEasy. All rights reserved.</div>`;
}
