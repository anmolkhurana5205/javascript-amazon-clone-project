import { addItemsToCart, cart, loadFromStorage } from "../../data/cart.js";

describe('Test Suite: add items to cart', () => {

  beforeEach(() => {
    const input = document.createElement('input');
    input.className = 'js-quantity-selector-15b6fc6f-327a-4ec4-896f-486349e85a3d';
    input.classList.add('js-quantity-selector-e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    input.value = 1;
    document.body.appendChild(input);
    spyOn(localStorage, 'setItem');
  });

  it('adding existing product to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity : 5,
        deliveryOptionId : '1'
      }]);
    });
    loadFromStorage();
    addItemsToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    // console.log(cart);
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart[0].quantity).toEqual(6);
  });

  it('adding new product to the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    loadFromStorage();
    addItemsToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    // console.log(cart);
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
  });

  afterEach(() => {
    const input = document.querySelector('.js-quantity-selector-e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    input.remove();
  });
  
});