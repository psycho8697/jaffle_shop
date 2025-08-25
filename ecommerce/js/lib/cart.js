const STORAGE_KEY = "shopeasy.cart.v1";

function readCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function findLineIndex(cart, productId) {
  return cart.findIndex((line) => line.productId === productId);
}

export function getCartCount() {
  return readCart().reduce((sum, line) => sum + line.quantity, 0);
}

export function getCartLines() {
  return readCart();
}

export function addToCart(product, quantity = 1) {
  const cart = readCart();
  const index = findLineIndex(cart, product.id);
  if (index >= 0) {
    cart[index].quantity += quantity;
  } else {
    cart.push({ productId: product.id, title: product.title, price: product.price, image: product.image, quantity });
  }
  writeCart(cart);
  return cart;
}

export function setQuantity(productId, quantity) {
  const cart = readCart();
  const index = findLineIndex(cart, productId);
  if (index >= 0) {
    if (quantity <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = quantity;
    }
    writeCart(cart);
  }
  return cart;
}

export function clearCart() {
  writeCart([]);
}

export function getTotals() {
  const lines = readCart();
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const shipping = subtotal > 0 ? 7.99 : 0;
  const tax = subtotal * 0.07;
  const total = subtotal + shipping + tax;
  return { subtotal, shipping, tax, total };
}
