import { renderHeader, renderFooter } from "../components/layout.js";
import { getCartCount, addToCart } from "../lib/cart.js";
import { products, getCategories } from "../data/products.js";

function renderProductCard(product) {
  const div = document.createElement("div");
  div.className = "card product";
  div.innerHTML = `
    <div class="thumb"><img alt="${product.title}" src="${product.image}"></div>
    <div class="card-inner">
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <div class="meta">
        <span class="price">$${product.price.toFixed(2)}</span>
        <button class="btn add-btn" data-id="${product.id}">Add to Cart</button>
      </div>
    </div>
  `;
  return div;
}

function applyFilters(list, query, category, sort) {
  let result = list.filter(p => {
    const matchesQuery = !query || (p.title + " " + p.description).toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "all" || p.category === category;
    return matchesQuery && matchesCategory;
  });
  if (sort === "price-asc") result.sort((a,b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a,b) => b.price - a.price);
  return result;
}

function renderFilters() {
  const select = document.getElementById("categoryFilter");
  const categories = getCategories();
  for (const c of categories) {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    select.appendChild(opt);
  }
}

function renderGrid(list) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  list.forEach(p => grid.appendChild(renderProductCard(p)));
}

function bindEvents() {
  const search = document.getElementById("search");
  const category = document.getElementById("categoryFilter");
  const sort = document.getElementById("sort");
  const grid = document.getElementById("productGrid");

  function update() {
    const filtered = applyFilters(products, search.value, category.value, sort.value);
    renderGrid(filtered);
  }

  search.addEventListener("input", update);
  category.addEventListener("change", update);
  sort.addEventListener("change", update);

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;
    const product = products.find(p => p.id === btn.dataset.id);
    if (product) {
      addToCart(product, 1);
      document.getElementById("cartCount").textContent = String(getCartCount());
      btn.textContent = "Added";
      setTimeout(() => { btn.textContent = "Add to Cart"; }, 800);
    }
  });

  update();
}

(function init() {
  renderHeader(getCartCount());
  renderFooter();
  renderFilters();
  bindEvents();
})();
