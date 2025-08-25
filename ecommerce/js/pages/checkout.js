import { renderHeader, renderFooter } from "../components/layout.js";
import { getCartCount, getCartLines, getTotals, clearCart } from "../lib/cart.js";

function renderSummary() {
  const items = getCartLines();
  const itemsHtml = items.map(i => `<div style="display:flex; justify-content:space-between; margin: 6px 0;"><span>${i.title} × ${i.quantity}</span><span>$${(i.price * i.quantity).toFixed(2)}</span></div>`).join("");
  document.getElementById("summaryItems").innerHTML = itemsHtml || "<p>No items.</p>";
  const t = getTotals();
  document.getElementById("sumSubtotal").textContent = `$${t.subtotal.toFixed(2)}`;
  document.getElementById("sumShipping").textContent = `$${t.shipping.toFixed(2)}`;
  document.getElementById("sumTax").textContent = `$${t.tax.toFixed(2)}`;
  document.getElementById("sumTotal").textContent = `$${t.total.toFixed(2)}`;
}

function handleSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form));
  sessionStorage.setItem("shopeasy.lastOrder", JSON.stringify({
    when: new Date().toISOString(),
    email: data.email,
    total: getTotals().total
  }));
  clearCart();
  location.href = "/success.html";
}

(function init() {
  renderHeader(getCartCount());
  renderFooter();
  renderSummary();
  document.getElementById("checkoutForm").addEventListener("submit", handleSubmit);
})();
