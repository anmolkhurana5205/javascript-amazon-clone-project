export const cart = JSON.parse(localStorage.getItem('cart')) || [];

export function addItemsToCart(productId) {
  let matchingProduct;
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingProduct = cartItem;
    }
  });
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
}

export function saveToCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function updateQuantity(productId, newQuantity) {
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      cartItem.quantity = newQuantity;
    }
  });
}

export function deleteCartItem(productId) {
  let matchingItem;
  cart.forEach((cartItem) => {
    if(cartItem.productId === productId) {
      matchingItem = cartItem;
    }
  });
  const index = cart.indexOf(matchingItem);
  cart.splice(index, 1);
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingProduct;
  cart.forEach(product => {
    if(product.productId === productId) {
      matchingProduct = product;
    }
  });
  matchingProduct.deliveryOptionId = deliveryOptionId;
};