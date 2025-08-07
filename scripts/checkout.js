import { showingTotalCartQuantity, managingOrderSummary, loadCart, loadCartFetch } from "../data/cart.js";
import { renderingCartItems } from "./checkout/renderingCart.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";

async function loadPage() {
  try {

    /*await Promise.all([
      loadProductsFetch(),
      loadCartFetch()
    ])*/
    // can write in this way also.

    // throw 'error1';
    // we can give any type of error. for now we throw error with string

    await loadProductsFetch();
  
    // await new Promise((resolve, reject) => {
    //   // throw 'error2';
    //   // this error is synchronous error.
    //   // this can be caught by '.catch' after promise (note but this promise is in await so error is caught by try and catch)
    //   loadCart(() => {
    //     resolve();
    //     // reject();
    //     // this is one of a kind of asynchronous error and asynchronous errors can only be handle by reject() manually and caught by .catch().

    //   });
    // });

    await loadCartFetch();

  }
  catch(error) {
    console.log('Unexpected error. Please try again');
    // console.log(error);
  }

  renderingCartItems();
  managingOrderSummary();
  showingTotalCartQuantity();
}
loadPage();
// for error handling in async await put the code which can cause trouble in try/catch block. by the way i already handle the error in loadProductsFetch() function so if any occur it get caught there only.
// try catch method of error handling can also be used with normal (synchronous code) also.

/*
async function loadPage() {
  console.log('load page');
  return 'value1';
}
this will be equals to 
function loadPage() {
  return new Promise( (resolve) => {
    console.log('load page');
    resolve('value1');
  });
}
*/

/*
// to run multiple promises at the same time (no order)
Promise.all([
  loadProductsFetch(),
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
*/
// in promise.all values given as arguements to all the resolves will become the parameter of 'then' as a list.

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