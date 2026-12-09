import { products } from "./data.js";

let cart = [];

export function getCart() {
  return cart;
}

// ham tinh tong so mon hang
export function getCartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

//ham them san pham vao gio hang
export function addToCart(id) {
  const inCart = cart.find((item) => item.id === id);
  if (inCart) {
    inCart.quantity++;
  } else {
    const p = products.find((item) => item.id === id);
    cart.push({
      id: p.id,
      name: p.name,
      price: p.price,
      thumbnail: p.thumbnail,
      quantity: 1,
    });
  }
}

// ham xoa san pham khoi gio hang
export function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
}
