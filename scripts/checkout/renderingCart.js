import { cart, saveToCart, showingTotalCartQuantity, updateQuantity, deleteCartItem, updateDeliveryOption, managingOrderSummary, findingMatchingCartItem } from "../../data/cart.js";
import { findingMatchingProduct } from "../../data/products.js";
import formatCurrency  from "../utils/money-format.js";
import { deliveryOptions, findingMatchingDeliveryOption, calculateDeliveryDate } from "../../data/deliveryOptions.js";
// import '../../data/backend-practice.js'; 
// import '../../data/cart-class.js'; 
// import '../../data/cart-oop.js'; 
// import '../../data/car.js';
// we made cart-oop and cart-class for practise only.

export function renderingCartItems() {
  let cartSummaryHtml = '';
  cart.forEach((cartItem) => {
    const { deliveryOptionId, productId, quantity } = cartItem;
    
    let matchingProduct = findingMatchingProduct(productId);
    let matchingDeliveryOption = findingMatchingDeliveryOption(deliveryOptionId);

    const deliveryDate = calculateDeliveryDate(matchingDeliveryOption.deliveryDays);

    cartSummaryHtml += `
    <div class="cart-item-container js-cart-item-container-${matchingProduct.id} js-cart-item-container">
      <div class="delivery-date">
        Delivery date: <span class="js-delivery-date-${matchingProduct.id}">${deliveryDate}</span>
      </div>
    
      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${matchingProduct.image}">
    
        <div class="cart-item-details">
          <div class="product-name js-product-name-${matchingProduct.id}">
            ${matchingProduct.name}
          </div>
          <div class="product-price js-product-price-${matchingProduct.id}">
            ${matchingProduct.getPrice()}
          </div>
          <div class="product-quantity js-product-quantity-${matchingProduct.id}">
            <span>
              Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${quantity}</span>
            </span>
            <span data-product-id="${matchingProduct.id}" class="update-quantity-link link-primary js-update-link js-update-link-${matchingProduct.id}">
              Update
            </span>
            <input type="number" value="${quantity}" class = "quantity-input js-quantity-input-${matchingProduct.id} invisible">
            <span data-product-id="${matchingProduct.id}" class="save-quantity-link link-primary js-save-quantity js-save-quantity-${matchingProduct.id} invisible">
              Save
            </span>
            <span data-product-id="${matchingProduct.id}" class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}">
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
      
      let newQuantity = +document.querySelector(`.js-quantity-input-${productId}`).value;
      if(newQuantity < 0) {
        alert('Not a valid quantity');
      }
      else if (newQuantity === 0) {
        deleteCartItem(productId);
        saveToCart();
        document.querySelector(`.js-cart-item-container-${productId}`).remove();
        showingTotalCartQuantity();
        managingOrderSummary();
      }
      else {
        updateQuantity(productId, newQuantity);
        saveToCart();
        
        document.querySelector(`.js-update-link-${productId}`).classList.remove('invisible');
        document.querySelector(`.js-quantity-input-${productId}`).classList.add('invisible');
        document.querySelector(`.js-save-quantity-${productId}`).classList.add('invisible');
        document.querySelector(`.js-quantity-label-${productId}`).classList.remove('invisible');
        document.querySelector(`.js-quantity-label-${productId}`).innerText = newQuantity;
        
        showingTotalCartQuantity();
        managingOrderSummary();
      }
    });
  });

  onClickDeliveryOption();
  
  function onClickDeliveryOption() {
    document.querySelectorAll('.js-delivery-option').forEach((deliveryOption) => {
      deliveryOption.addEventListener('click', () => {
        const {productId, deliveryOptionId} = deliveryOption.dataset;
        updateDeliveryOption(productId, deliveryOptionId);
        saveToCart();
  
        let matchingCartItem = findingMatchingCartItem(productId);
        document.querySelector(`.js-delivery-options-${productId}`).innerHTML = deliveryOptionsHTML(matchingCartItem);
  
        let matchingDeliveryOption = findingMatchingDeliveryOption(deliveryOptionId);
        document.querySelector(`.js-delivery-date-${productId}`).innerText = calculateDeliveryDate(matchingDeliveryOption.deliveryDays);
        onClickDeliveryOption();
        managingOrderSummary();
      });
    });
  }
  function deliveryOptionsHTML(cartItem) {
  let deliveryHTML = ``;
  
    deliveryOptions.forEach((deliveryOption) => {
  
      const dateString = calculateDeliveryDate(deliveryOption.deliveryDays);
      const priceString = deliveryOption.deliveryPriceCents === 0 ? 'FREE' : `$${formatCurrency(deliveryOption.deliveryPriceCents)} -`;
  
      const isChecked = cartItem.deliveryOptionId === deliveryOption.id;
  
      deliveryHTML += `
        <div class="delivery-option js-delivery-option js-delivery-option-${cartItem.productId}-${deliveryOption.id}"
        data-product-id="${cartItem.productId}"
        data-delivery-option-id="${deliveryOption.id}">
          <input type="radio"
            ${isChecked ? 'checked' : ''}
            class="delivery-option-input js-delivery-option-input-${cartItem.productId}-${deliveryOption.id}"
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
}