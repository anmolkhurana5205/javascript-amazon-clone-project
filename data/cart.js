export const cart = JSON.parse(localStorage.getItem('cart')) || [{
  productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6', 
  quantity: 2
}, 
{
  productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d', 
  quantity: 10 
}];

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
      quantity
    });
  }
  saveToCart();
  console.log(cart);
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