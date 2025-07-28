import { renderingCartItems } from '../../checkout/renderingCart.js';
import { loadFromStorage, cart } from "../../data/cart.js";

describe('Test Suite: rendering cart items', () => {

  beforeEach(() => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
        {
        productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity : 5,
        deliveryOptionId : '1'
        }, 
        {
        productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity : 2,
        deliveryOptionId : '1'
        }
      ]);
    });
  });

  it('how the page looks', () => {
    document.querySelector('.js-test-container').innerHTML = `
    <div class = "js-order-summary"></div>
    `;
    loadFromStorage();
    renderingCartItems();
    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2);
    expect(document.querySelector('.js-product-quantity-e43638ce-6aa0-4b85-b27f-e1d07eb678c6').innerText).toContain('Quantity: 5');
    expect(document.querySelector('.js-product-quantity-15b6fc6f-327a-4ec4-896f-486349e85a3d').innerText).toContain('Quantity: 2');
  });

  it('how the page reacts : deleting the product', ()  => {
    document.querySelector('.js-test-container').innerHTML = `
    <div class = "js-order-summary"></div>
    <div class = "js-return-to-home-link"></div>
    <div class = "js-payment-summary-total-items"></div>
    <div class = "js-total-amount-without-tax"></div>
    <div class = "js-total-delivery-charge"></div>
    <div class = "js-total-amount-before-tax"></div>
    <div class = "js-ten-percent-tax"></div>
    <div class = "js-order-total"></div>
    `;

    loadFromStorage();
    renderingCartItems();

    spyOn(localStorage, 'setItem');

    document.querySelector('.js-delete-link-e43638ce-6aa0-4b85-b27f-e1d07eb678c6').click();
    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
    
    expect(document.querySelector(`.js-cart-item-container-e43638ce-6aa0-4b85-b27f-e1d07eb678c6`)).toEqual(null);
    expect(document.querySelector(`.js-cart-item-container-15b6fc6f-327a-4ec4-896f-486349e85a3d`)).not.toEqual(null);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');

  });

  afterEach(() => {
    document.querySelector('.js-test-container').innerText = '';
  });

});