import { renderHeader, renderFooter } from "../components/layout.js";
import { getCartCount } from "../lib/cart.js";

(function init() {
  renderHeader(getCartCount());
  renderFooter();
  const raw = sessionStorage.getItem("shopeasy.lastOrder");
  if (raw) {
    const order = JSON.parse(raw);
    const when = new Date(order.when);
    document.getElementById("orderMeta").textContent = `Order placed on ${when.toLocaleString()} for $${Number(order.total).toFixed(2)}.`;
  }
})();
