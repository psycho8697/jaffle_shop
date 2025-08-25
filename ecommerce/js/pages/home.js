import { renderHeader, renderFooter } from "../components/layout.js";
import { getCartCount } from "../lib/cart.js";

(function init() {
  renderHeader(getCartCount());
  renderFooter();
})();
