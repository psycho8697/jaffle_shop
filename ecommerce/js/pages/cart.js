import { renderHeader, renderFooter } from "../components/layout.js";
import { getCartCount, getCartLines, setQuantity, clearCart, getTotals } from "../lib/cart.js";

function renderCart() {
  const container = document.getElementById("cartContainer");
  const lines = getCartLines();
  if (lines.length === 0) {
    container.innerHTML = `<div class="card-inner"><p>Your cart is empty.</p><p><a class="btn" href="/products.html">Browse products</a></p></div>`;
    return;
  }

  const itemsHtml = lines.map(line => `
    <div class="cart-line">
      <img alt="${line.title}" src="${line.image}" width="64" height="48" />
      <div>
        <div>${line.title}</div>
        <div class="muted">$${line.price.toFixed(2)} each</div>
      </div>
      <div>
        <input class="qty-input" type="number" min="0" value="${line.quantity}" data-id="${line.productId}" />
      </div>
    </div>`).join("");

  const totals = getTotals();
  container.innerHTML = `
    <div class="card-inner">
      ${itemsHtml}
      <div class="cart-summary">
        <div>
          <div>Subtotal</div>
          <div>Shipping</div>
          <div>Tax</div>
          <strong>Total</strong>
        </div>
        <div style="text-align:right">
          <div>$${totals.subtotal.toFixed(2)}</div>
          <div>$${totals.shipping.toFixed(2)}</div>
          <div>$${totals.tax.toFixed(2)}</div>
          <strong>$${totals.total.toFixed(2)}</strong>
        </div>
      </div>
      <div style="display:flex; gap: 8px; margin-top: 16px;">
        <a class="btn" href="/checkout.html">Checkout</a>
        <button class="btn danger" id="clearCart">Clear Cart</button>
      </div>
    </div>
  `;
}

function bindEvents() {
  const container = document.getElementById("cartContainer");
  container.addEventListener("change", (e) => {
    const input = e.target.closest(".qty-input");
    if (!input) return;
    const id = input.dataset.id;
    const qty = parseInt(input.value, 10) || 0;
    setQuantity(id, qty);
    document.getElementById("cartCount").textContent = String(getCartCount());
    renderCart();
  });
  container.addEventListener("click", (e) => {
    const btn = e.target.closest("#clearCart");
    if (!btn) return;
    clearCart();
    document.getElementById("cartCount").textContent = String(getCartCount());
    renderCart();
  });
}

(function init() {
  renderHeader(getCartCount());
  renderFooter();
  renderCart();
  bindEvents();
})();
