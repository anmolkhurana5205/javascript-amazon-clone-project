function Cart(localStorageKey) {
  const cart = {
    cartItems: undefined,
  
    loadFromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey)) || [];
    },
    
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
    },
    
    findingMatchingCartItem(productId) {
      let matchingCartItem;
      this.cartItems.forEach((cartItem) => {
        if(productId === cartItem.productId) {
          matchingCartItem = cartItem;
        }
      });
      return matchingCartItem;
    },
  
    showingTotalCartQuantity() {
      let totalItemsInCart = 0;
      this.cartItems.forEach((cartItem) => {
        totalItemsInCart += cartItem.quantity;
      });
      document.querySelector('.js-return-to-home-link').innerText = `${totalItemsInCart} items`;
      document.querySelector('.js-payment-summary-total-items').innerText = `Items (${totalItemsInCart}):`;
    },
  
    saveToCart() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },
  
    updateQuantity(productId, newQuantity) {
      let matchingCartItem = this.findingMatchingCartItem(productId);
      if (matchingCartItem) {
        matchingCartItem.quantity = newQuantity;
      }
    },
  
    deleteCartItem(productId) {
      let matchingCartItem = this.findingMatchingCartItem(productId);
      if (matchingCartItem) {
        const index = this.cartItems.indexOf(matchingCartItem);
        this.cartItems.splice(index, 1);
      }
    },
  
    updateDeliveryOption(productId, deliveryOptionId) {
      let matchingCartItem = this.findingMatchingCartItem(productId);
      if((matchingCartItem) && ((deliveryOptionId === '1') || (deliveryOptionId === '2') || (deliveryOptionId === '3'))) {
        matchingCartItem.deliveryOptionId = deliveryOptionId;
      }
    },
  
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
  };

  return cart;
}

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');


cart.loadFromStorage();
businessCart.loadFromStorage();

// now the cart is initilizing at runtime which helps in testing the addItemsToCart button's functionality.
// benefits of converting the whole file into object 
// 1. all related data like cartItems and its behaviour (like addItemsToCart, deleteCartItem) are grouped inside a single object, no need for global variable (avoid polluting the global name space)
// 2. better testability
// 3. improves readability and structure
// 4. it also helps in code scalability.


// lets say i want to add a new and improved features in the amazon business webpage so i need a seperate cart for that purpose. so with this above OOP method a can easily create a new seperate cart with its seperate behaviour.

console.log(cart);
console.log(businessCart);