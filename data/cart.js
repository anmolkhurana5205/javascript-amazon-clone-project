export const cart = [];

export function maintainingDuplicateItemQuantity(productId, productName) {
  let matchingProduct;
  cart.forEach((cartItem) => {
    if(cartItem.productId === productId) {
      matchingProduct = cartItem;
    }
  });
  const quantity = +document.querySelector(`.js-quantity-selector-${productId}`).value;
  if(matchingProduct) {
    matchingProduct.quantity += quantity;
  }
  else {
    cart.push({
      productId,
      productName,
      quantity
    });
  }
  console.log(cart);
}