import { products } from "../data/products.js";
import formatCurrency  from "../scripts/utils/money-format.js";

export const cart = JSON.parse(localStorage.getItem('cart')) || [];

export function addItemsToCart(productId) {
  let matchingProduct;
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingProduct = cartItem;
    }
  });
  const quantity = +document.querySelector(`.js-quantity-selector-${productId}`).value;
  if (matchingProduct) {
    matchingProduct.quantity += quantity;
  }
  else {
    cart.push({
      productId,
      quantity,
      deliveryOptionId : '1'
    });
  }
  saveToCart();
}

export function showingTotalCartQuantity() {
  let totalItemsInCart = 0;
  cart.forEach((cartItem) => {
    totalItemsInCart += cartItem.quantity;
  });
  document.querySelector('.js-return-to-home-link').innerText = `${totalItemsInCart} items`;
  document.querySelector('.js-payment-summary-total-items').innerText = `Items (${totalItemsInCart}):`;
}

export function saveToCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function updateQuantity(productId, newQuantity) {
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      cartItem.quantity = newQuantity;
    }
  });
}

export function deleteCartItem(productId) {
  let matchingItem;
  cart.forEach((cartItem) => {
    if(cartItem.productId === productId) {
      matchingItem = cartItem;
    }
  });
  const index = cart.indexOf(matchingItem);
  cart.splice(index, 1);
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingProduct;
  cart.forEach(product => {
    if(product.productId === productId) {
      matchingProduct = product;
    }
  });
  matchingProduct.deliveryOptionId = deliveryOptionId;
}

export function countingTotalAmountWithoutTax() {
  let totalAmountWithoutTax = 0;
  cart.forEach((cartItem) => {
    const { quantity, productId } = cartItem;
    let matchingProduct;
    products.forEach((product) => {
      if(productId === product.id) {
        matchingProduct = product;
      }
    });
    totalAmountWithoutTax += matchingProduct.priceCents*quantity
  });
  document.querySelector('.js-total-amount-without-tax').innerText = `$${formatCurrency(totalAmountWithoutTax)}`;
}