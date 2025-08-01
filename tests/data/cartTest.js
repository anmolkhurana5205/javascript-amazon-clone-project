import { addItemsToCart, cart, loadFromStorage, deleteCartItem, updateDeliveryOption } from "../../data/cart.js";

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
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity : 6,
      deliveryOptionId : '1'
    }]));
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
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity : 1,
      deliveryOptionId : '1'
    }]));
  });
  
  afterEach(() => {
    const input = document.querySelector('.js-quantity-selector-e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    input.remove();
  });
  
});

describe('Test Suite: deleteCartItem(productId) function', () => {
  
  it('deleting product that is in the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
        {
          productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity : 1,
          deliveryOptionId : '1'
        }, 
        {
          productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity : 2,
          deliveryOptionId : '1'
        }
      ]);
    });
    loadFromStorage();
    deleteCartItem('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    // console.log(cart);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart[0].quantity).toEqual(2);
    expect(cart[0].deliveryOptionId).toEqual('1');
  });
  
  it('deleting product that is not in the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
        {
          productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity : 1,
          deliveryOptionId : '1'
        }, 
        {
          productId : '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity : 2,
          deliveryOptionId : '1'
        }
      ]);
    });
    loadFromStorage();
    deleteCartItem('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
    // console.log(JSON.parse(JSON.stringify(cart))); // deep copy to freeze the structure
    expect(cart.length).toEqual(2);

    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryOptionId).toEqual('1');

    expect(cart[1].productId).toEqual('15b6fc6f-327a-4ec4-896f-486349e85a3d');
    expect(cart[1].quantity).toEqual(2);
    expect(cart[1].deliveryOptionId).toEqual('1');
  });
});

describe('Test Suite: updateDeliveryOption(productId, deliveryOptionId) function', () => {
  
  it('Updating delivery option of item that is present in the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
        {
          productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity : 1,
          deliveryOptionId : '1'
        }
      ]);
    });
    loadFromStorage();
    updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', '2');
    // console.log(cart);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryOptionId).toEqual('2');
  });

  it('Updating delivery option of item that is not present in the cart', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
        {
          productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity : 1,
          deliveryOptionId : '1'
        }
      ]);
    });
    loadFromStorage();
    updateDeliveryOption('15b6fc6f-327a-4ec4-896f-486349e85a3d', '2');
    // console.log(cart);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryOptionId).toEqual('1');
  });

  it('When the delivery option is invalid', () => {
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
        {
          productId : 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity : 1,
          deliveryOptionId : '1'
        }
      ]);
    });
    loadFromStorage();
    updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6', '4');
    // console.log(cart);
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryOptionId).toEqual('1');
  });

});