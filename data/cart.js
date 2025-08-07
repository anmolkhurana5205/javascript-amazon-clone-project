import { findingMatchingProduct } from "../data/products.js";
import formatCurrency  from "../scripts/utils/money-format.js";
import { findingMatchingDeliveryOption } from "./deliveryOptions.js"
import { addOrder } from "./orders.js";

export let cart;

loadFromStorage();
// now the cart is initilizing at runtime which helps in testing the addItemsToCart button's functionality.

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart')) || [];
}

export function addItemsToCart(productId) {
  let matchingProduct = findingMatchingCartItem(productId);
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
  let matchingCartItem = findingMatchingCartItem(productId);
  matchingCartItem.quantity = newQuantity;
}

export function deleteCartItem(productId) {
  let matchingCartItem = findingMatchingCartItem(productId);
  if (matchingCartItem) {
    const index = cart.indexOf(matchingCartItem);
    cart.splice(index, 1);
  }
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingCartItem = findingMatchingCartItem(productId);
  if((matchingCartItem) && ((deliveryOptionId === '1') || (deliveryOptionId === '2') || (deliveryOptionId === '3'))) {
    matchingCartItem.deliveryOptionId = deliveryOptionId;
  }
}

export function managingOrderSummary() {
  let totalAmountWithoutTaxAndDelivery = 0;
  let totalDeliveryCharge = 0;

  cart.forEach((cartItem) => {

    const { quantity, productId, deliveryOptionId } = cartItem;
    
    let matchingProduct = findingMatchingProduct(productId);
    totalAmountWithoutTaxAndDelivery += matchingProduct.priceCents*quantity;

    let matchingDeliveryOption = findingMatchingDeliveryOption(deliveryOptionId);
    totalDeliveryCharge += matchingDeliveryOption.deliveryPriceCents;

  });

  const totalAmountBeforeTax = totalAmountWithoutTaxAndDelivery + totalDeliveryCharge;
  const tenPercentTax = totalAmountBeforeTax*0.1
  const orderTotal = tenPercentTax + totalAmountBeforeTax;

  const paymentSummaryHtml = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div class="js-payment-summary-total-items"></div>
      <div class="payment-summary-money js-total-amount-without-tax">
        $${formatCurrency(totalAmountWithoutTaxAndDelivery)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money js-total-delivery-charge">
        $${formatCurrency(totalDeliveryCharge)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money js-total-amount-before-tax">
        $${formatCurrency(totalAmountBeforeTax)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money js-ten-percent-tax">
        $${formatCurrency(tenPercentTax)}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money js-order-total">
        $${formatCurrency(orderTotal)}
      </div>
    </div>

    <button class="place-order-button button-primary js-place-order-button">
      Place your order
    </button>
  `;
  document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHtml;
  
  // document.querySelector('.js-total-amount-without-tax').innerText = `$${formatCurrency(totalAmountWithoutTaxAndDelivery)}`;
  // document.querySelector('.js-total-delivery-charge').innerText = `$${formatCurrency(totalDeliveryCharge)}`;
  // document.querySelector('.js-total-amount-before-tax').innerText = `$${formatCurrency(totalAmountBeforeTax)}`;
  // document.querySelector('.js-ten-percent-tax').innerText = `$${formatCurrency(tenPercentTax)}`;
  // document.querySelector('.js-order-total').innerText = `$${formatCurrency(orderTotal)}`;

  document.querySelector('.js-place-order-button').addEventListener('click', async () => {
    try {
      const response = await fetch('https://supersimplebackend.dev/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cart: cart
        })
      })
  
      const order = await response.json();

      // console.log(order);
      addOrder(order);
    } catch (error) {
      console.log('Unexpected error. Please try again');
      console.log(error);
    }
    window.location.href = 'orders.html';
  });
}

export function findingMatchingCartItem(productId) {
  let matchingCartItem;
  cart.forEach((cartItem) => {
    if(productId === cartItem.productId) {
      matchingCartItem = cartItem;
    }
  });
  return matchingCartItem;
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log('load cart');
    fun();
  });
  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}

export async function loadCartFetch() {
  const response = await fetch('https://supersimplebackend.dev/cart');
  const data = await response.text();
  console.log('load cart');
  return data;
}