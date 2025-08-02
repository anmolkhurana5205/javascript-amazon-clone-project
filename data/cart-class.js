class Cart {
  cartItems;
  #localStorageKey;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }
  
  #loadFromStorage() {
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) || [];
  }
  
  addItemsToCart(productId) {
    let matchingProduct = this.findingMatchingCartItem(productId);
    if (matchingProduct) {
      matchingProduct.quantity += 1;
    }
    else {
      this.cartItems.push({
        productId,
        quantity: 1,
        deliveryOptionId : '1'
      });
    }
    this.saveToCart();
  }
  
  findingMatchingCartItem(productId) {
    let matchingCartItem;
    this.cartItems.forEach((cartItem) => {
      if(productId === cartItem.productId) {
        matchingCartItem = cartItem;
      }
    });
    return matchingCartItem;
  }

  showingTotalCartQuantity() {
    let totalItemsInCart = 0;
    this.cartItems.forEach((cartItem) => {
      totalItemsInCart += cartItem.quantity;
    });
    document.querySelector('.js-return-to-home-link').innerText = `${totalItemsInCart} items`;
    document.querySelector('.js-payment-summary-total-items').innerText = `Items (${totalItemsInCart}):`;
  }

  saveToCart() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  updateQuantity(productId, newQuantity) {
    let matchingCartItem = this.findingMatchingCartItem(productId);
    if (matchingCartItem) {
      matchingCartItem.quantity = newQuantity;
    }
  }
  
  deleteCartItem(productId) {
    let matchingCartItem = this.findingMatchingCartItem(productId);
    if (matchingCartItem) {
      const index = this.cartItems.indexOf(matchingCartItem);
      this.cartItems.splice(index, 1);
    }
  }

  updateDeliveryOption(productId, deliveryOptionId) {
    let matchingCartItem = this.findingMatchingCartItem(productId);
    if((matchingCartItem) && ((deliveryOptionId === '1') || (deliveryOptionId === '2') || (deliveryOptionId === '3'))) {
      matchingCartItem.deliveryOptionId = deliveryOptionId;
    }
  }
  
  managingOrderSummary() {
    let totalAmountWithoutTaxAndDelivery = 0;
    let totalDeliveryCharge = 0;
  
    this.cartItems.forEach((cartItem) => {
  
      const { quantity, productId, deliveryOptionId } = cartItem;
      
      let matchingProduct = findingMatchingProduct(productId);
      totalAmountWithoutTaxAndDelivery += matchingProduct.priceCents*quantity;
  
      let matchingDeliveryOption = findingMatchingDeliveryOption(deliveryOptionId);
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

}

const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');
// these both are the instance of the class Cart and we can check by the (object instanceof class)

// while working on big project someone can easily write thing like this 
// cart.localStorageKey = 'aaa';
// now due to above thing our cart is started getting save in different localStorage
// and this is a problem and to solve this problem we have to do something so that feilds and the behaviour of the class can only be accessed inside the class and not outside the class. 
// for that we use '#' symbol.
// now if someone will write : cart.#localStorageKey = 'aaa'; then this will show error as you are trying to change the private property.

console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);
