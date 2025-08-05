import { renderingCartItems } from '../../scripts/checkout/renderingCart.js';
import { loadFromStorage, cart } from "../../data/cart.js";
import { loadProducts, loadProductsFetch } from '../../data/products.js';

describe('Test Suite: rendering cart items', () => {

  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    });
  })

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
    expect(document.querySelector('.js-product-name-e43638ce-6aa0-4b85-b27f-e1d07eb678c6').innerText).toEqual('Black and Gray Athletic Cotton Socks - 6 Pairs');
    expect(document.querySelector('.js-product-name-15b6fc6f-327a-4ec4-896f-486349e85a3d').innerText).toEqual('Intermediate Size Basketball');
    expect(document.querySelector('.js-product-price-e43638ce-6aa0-4b85-b27f-e1d07eb678c6').innerText).toEqual('$10.90');
    expect(document.querySelector('.js-product-price-15b6fc6f-327a-4ec4-896f-486349e85a3d').innerText).toEqual('$20.95');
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

    expect(document.querySelector('.js-product-name-e43638ce-6aa0-4b85-b27f-e1d07eb678c6').innerText).toEqual('Black and Gray Athletic Cotton Socks - 6 Pairs');
    
    document.querySelector('.js-delete-link-e43638ce-6aa0-4b85-b27f-e1d07eb678c6').click();
    expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
    
    expect(document.querySelector(`.js-cart-item-container-e43638ce-6aa0-4b85-b27f-e1d07eb678c6`)).toEqual(null);
    expect(document.querySelector(`.js-cart-item-container-15b6fc6f-327a-4ec4-896f-486349e85a3d`)).not.toEqual(null);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(document.querySelector('.js-product-name-15b6fc6f-327a-4ec4-896f-486349e85a3d').innerText).toEqual('Intermediate Size Basketball');

  });

  it('how the page reacts : updating the delivery option', ()  => {
    document.querySelector('.js-test-container').innerHTML = `
    <div class = "js-order-summary"></div>
    <div class = "js-total-amount-without-tax"></div>
    <div class = "js-total-delivery-charge"></div>
    <div class = "js-total-amount-before-tax"></div>
    <div class = "js-ten-percent-tax"></div>
    <div class = "js-order-total"></div>
    `;

    loadFromStorage();
    renderingCartItems();

    spyOn(localStorage, 'setItem');
    
    document.querySelector(".js-delivery-option-e43638ce-6aa0-4b85-b27f-e1d07eb678c6-3").click();

    expect(document.querySelector('.js-delivery-option-input-e43638ce-6aa0-4b85-b27f-e1d07eb678c6-3').checked).toEqual(true);
    expect(cart.length).toBe(2);
    expect(cart[0].productId).toBe('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].deliveryOptionId).toBe('3');
    expect(document.querySelector('.js-total-delivery-charge').innerText).toBe('$9.99');
    expect(document.querySelector('.js-total-amount-before-tax').innerText).toBe('$106.39');
  });

  afterEach(() => {
    document.querySelector('.js-test-container').innerText = '';
  });

});