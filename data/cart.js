import { products } from "../data/products.js";
import formatCurrency  from "../scripts/utils/money-format.js";
import { deliveryOptions } from "./deliveryOptions.js"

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

export function managingOrderSummary() {
  let totalAmountWithoutTaxAndDelivery = 0;
  let totalDeliveryCharge = 0;

  cart.forEach((cartItem) => {

    const { quantity, productId, deliveryOptionId } = cartItem;
    
    let matchingProduct;
    products.forEach((product) => {
      if(productId === product.id) {
        matchingProduct = product;
      }
    });
    totalAmountWithoutTaxAndDelivery += matchingProduct.priceCents*quantity;

    let matchingDeliveryOption;
    deliveryOptions.forEach((deliveryOption) => {
      if(deliveryOptionId === deliveryOption.id) {
        matchingDeliveryOption = deliveryOption;
      }
    });
    totalDeliveryCharge += matchingDeliveryOption.deliveryPriceCents;

  });

  const totalAmountBeforeTax = totalAmountWithoutTaxAndDelivery + totalDeliveryCharge;
  const tenPercentTax = totalAmountBeforeTax*0.1
  const orderTotal = tenPercentTax + totalAmountBeforeTax;
  
  document.querySelector('.js-total-amount-without-tax').innerText = `$${formatCurrency(totalAmountWithoutTaxAndDelivery)}`;
  document.querySelector('.js-total-delivery-charge').innerText = `$${formatCurrency(totalDeliveryCharge)}`;
  document.querySelector('.js-total-amount-before-tax').innerText = `$${formatCurrency(totalAmountBeforeTax)}`;
  document.querySelector('.js-ten-percent-tax').innerText = `$${formatCurrency(tenPercentTax)}`;
  document.querySelector('.js-order-total').innerText = `$${formatCurrency(orderTotal)}`;
}