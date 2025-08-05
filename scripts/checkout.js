import { showingTotalCartQuantity, managingOrderSummary } from "../data/cart.js";
import { renderingCartItems } from "./checkout/renderingCart.js";
import { loadProducts } from "../data/products.js";

loadProducts(() => {
  renderingCartItems();
  showingTotalCartQuantity();
  managingOrderSummary();
});

