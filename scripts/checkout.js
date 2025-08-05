import { showingTotalCartQuantity, managingOrderSummary } from "../data/cart.js";
import { renderingCartItems } from "./checkout/renderingCart.js";
import { loadProducts } from "../data/products.js";
import { loadCart } from "../data/cart.js";

// to run multiple promises at the same time (no order)
Promise.all([
  new Promise((resolve) => {
    loadProducts(() => {
      resolve();
    });
  }),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })
]).then(() => {
  renderingCartItems();
  showingTotalCartQuantity();
  managingOrderSummary();
});
// in promise.all values given as arguements to all the resolves will become the parameter of then as a list.

/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve();
  });

}).then(() => {
  return new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  });

}).then(() => {
  renderingCartItems();
  showingTotalCartQuantity();
  managingOrderSummary();
});
*/
// arguement in resolve(arg) will be the value of parameter of then.

// loadProducts(() => {
//   renderingCartItems();
//   showingTotalCartQuantity();
//   managingOrderSummary();
// });
// if we use call backs then our code become more nested and promise keeps out code flat.