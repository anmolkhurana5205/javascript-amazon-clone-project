import { cart, saveToCart, showingTotalCartQuantity, updateQuantity, deleteCartItem, updateDeliveryOption, managingOrderSummary } from "../data/cart.js";
import { products } from "../data/products.js";
import formatCurrency  from "./utils/money-format.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryOptions } from "../data/deliveryOptions.js"

renderingCartItems();
showingTotalCartQuantity();
managingOrderSummary();

function renderingCartItems() {
  let cartSummaryHtml = '';
  cart.forEach((cartItem) => {

    let matchingProduct;
    products.forEach((product) => {
      if (cartItem.productId === product.id) {
        matchingProduct = product;
      }
    });

    const { deliveryOptionId } = cartItem;

    let matchingDeliveryOption;
    deliveryOptions.forEach((deliveryOption) => {
      if(deliveryOptionId === deliveryOption.id) {
        matchingDeliveryOption = deliveryOption;
      }
    });
    const deliveryDate = dayjs().add(matchingDeliveryOption.deliveryDays, 'days').format('dddd, MMMM D');

    cartSummaryHtml += `
    <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
      <div class="delivery-date">
        Delivery date: <span class="js-delivery-date-${matchingProduct.id}">${deliveryDate}</span>
      </div>
    
      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingProduct.image}">
    
        <div class="cart-item-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-price">
            $${formatCurrency(matchingProduct.priceCents)}
          </div>
          <div class="product-quantity">
            <span>
              Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
            </span>
            <span data-product-id="${matchingProduct.id}" class="update-quantity-link link-primary js-update-link js-update-link-${matchingProduct.id}">
              Update
            </span>
            <input type="number" value="${cartItem.quantity}" class = "quantity-input js-quantity-input-${matchingProduct.id} invisible">
            <span data-product-id="${matchingProduct.id}" class="save-quantity-link link-primary js-save-quantity js-save-quantity-${matchingProduct.id} invisible">
              Save
            </span>
            <span data-product-id="${matchingProduct.id}" class="delete-quantity-link link-primary js-delete-link">
              Delete
            </span>
          </div>
        </div>
    
        <div class="delivery-options js-delivery-options-${matchingProduct.id}">
          ${deliveryOptionsHTML(cartItem)}
        </div>
      </div>
    </div>`;
  });
  document.querySelector('.js-order-summary').innerHTML = cartSummaryHtml;

  
  document.querySelectorAll('.js-delete-link').forEach((dltLink) => {
    dltLink.addEventListener('click', () => {
      const { productId } = dltLink.dataset;
      deleteCartItem(productId);
      saveToCart();
      document.querySelector(`.js-cart-item-container-${productId}`).remove();
  
      showingTotalCartQuantity();
      managingOrderSummary();
    });
  });
  
  document.querySelectorAll('.js-update-link').forEach((updateLink) => {
    updateLink.addEventListener('click', () => {
      const { productId } = updateLink.dataset;
      updateLink.classList.add('invisible');
      document.querySelector(`.js-quantity-input-${productId}`).classList.remove('invisible');
      document.querySelector(`.js-save-quantity-${productId}`).classList.remove('invisible');
      document.querySelector(`.js-quantity-label-${productId}`).classList.add('invisible');
    });
  });
  
  document.querySelectorAll(`.js-save-quantity`).forEach((saveLink) => {
    saveLink.addEventListener('click', () => {
      
      const { productId } = saveLink.dataset;
      
      let quantity = +document.querySelector(`.js-quantity-input-${productId}`).value;
      if(quantity < 0) {
        alert('Not a valid quantity');
      }
      else if (quantity === 0) {
        deleteCartItem(productId);
        saveToCart();
        document.querySelector(`.js-cart-item-container-${productId}`).remove();
        showingTotalCartQuantity();
        managingOrderSummary();
      }
      else {
        updateQuantity(productId, quantity);
        saveToCart();
        
        document.querySelector(`.js-update-link-${productId}`).classList.remove('invisible');
        document.querySelector(`.js-quantity-input-${productId}`).classList.add('invisible');
        document.querySelector(`.js-save-quantity-${productId}`).classList.add('invisible');
        document.querySelector(`.js-quantity-label-${productId}`).classList.remove('invisible');
        document.querySelector(`.js-quantity-label-${productId}`).innerText = quantity;
        
        showingTotalCartQuantity();
        managingOrderSummary();
      }
    });
  });

  onClickDeliveryOption();
  
}
function onClickDeliveryOption() {
  document.querySelectorAll('.js-delivery-option').forEach((deliveryOption) => {
    deliveryOption.addEventListener('click', () => {
      const {productId, deliveryOptionId} = deliveryOption.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      saveToCart();
      let matchingCartItem;
      cart.forEach((cartItem) => {
        if(productId === cartItem.productId) {
          matchingCartItem = cartItem;
        }
      });
  
      document.querySelector(`.js-delivery-options-${productId}`).innerHTML = deliveryOptionsHTML(matchingCartItem);

      let matchingDeliveryOption;
      deliveryOptions.forEach(dyOption => {
        if(dyOption.id === deliveryOptionId) {
          matchingDeliveryOption = dyOption;
        }
      })
      document.querySelector(`.js-delivery-date-${productId}`).innerText = dayjs().add(matchingDeliveryOption.deliveryDays, 'days').format('dddd, MMMM D');
      onClickDeliveryOption();
      managingOrderSummary();
    });
  });
}
function deliveryOptionsHTML(cartItem) {
let deliveryHTML = ``;

  deliveryOptions.forEach((deliveryOption) => {

    const today = dayjs();
    const deliveryDate = today.add(deliveryOption.deliveryDays, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');
    const priceString = deliveryOption.deliveryPriceCents === 0 ? 'FREE' : `$${formatCurrency(deliveryOption.deliveryPriceCents)} -`;

    const isChecked = cartItem.deliveryOptionId === deliveryOption.id;

    deliveryHTML += `
      <div class="delivery-option js-delivery-option"
      data-product-id="${cartItem.productId}"
      data-delivery-option-id="${deliveryOption.id}">
        <input type="radio"
          ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${cartItem.productId}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            ${priceString} Shipping
          </div>
        </div>
      </div>
    `
  });
  return `<div class="delivery-options-title">
          Choose a delivery option:
        </div>` + deliveryHTML;
}