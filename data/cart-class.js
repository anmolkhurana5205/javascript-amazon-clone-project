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

/*
const date = new Date();
console.log(date);
console.log(date.toDateString());
console.log(date.toLocaleTimeString());
*/
// exploring the built-in class (Date)

/*
inside module this = undefined
other this = window
*/
// using 'this' outside the object

/*
const object1 = {
  a: 2,
  b: this.a
}
console.log(object1);
*/
// in the above snippet we are try to use the 'this' keyword while defining the object. that's why it will not work.

/*
function logThis() {
  console.log(this);
}
logThis();
// here 'this' try to hold the outer scope of function which is nothing in module so it has undefined value.
// output : undefined
logThis.call('hello');
// output : hello
*/
// in the above snippet we are try to use the 'this' keyword inside the fuction
// when we use .call() then 'this' becomes the extra new parameter in the start of the parameter list.

/*
const object = {
  method: () => {
    console.log(this);
    // output : undefined 
    // here 'this' holds the object which is outside the block in which method is placed.
  },
  method1: function() {
    console.log(this);
    // output : object
    // here 'this' holds the object which is outside the method1 which is 'object'.
    [1, 2, 3].forEach(function() {
      console.log(this);
      // output :
      // undefined
      // undefined
      // undefined
      // now here 'this' is inside the normal funtion (function ()) so it holds object outside the function but there is no object that's why it shows undefined.
    });
    [1, 2, 3].forEach(() => {
      console.log(this);
      // output :
      // object
      // object
      // object
      // now here 'this' is inside the arrow funtion so it holds object outside the block in which function is defined which is 'object' that's why it shows object.
    });
  },
}
object.method1();
*/
// arrow function doesn't change the value of 'this', it keeps the value same as outside the block (where the arrow function was created), not where it is called from.

/*
const obj = {
  name: 'anmol',
  greet: function() {
    console.log(this.name);
  }
}
obj.greet();
// output : anmol
const greetfn = obj.greet;
greetfn();
*/
// error message : Uncaught TypeError: Cannot read properties of undefined (reading 'name')
// but when i did the above thing method became the normal function which is not called by any object so this became undefined and we can't read the property (name) of undefined that's why this message is displaying.