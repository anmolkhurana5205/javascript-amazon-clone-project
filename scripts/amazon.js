import { cart, addItemsToCart } from "../data/cart.js";
import { products, loadProducts, loadProductsFetch } from "../data/products.js";

loadProductsFetch().then(() => {
  renderProductsGrid();
});

// loadProducts(renderProductsGrid);

export function renderProductsGrid() {
  let productsHTML = '';
  products.forEach((product) => {
    productsHTML += `
      <div class="product-container">
        <div class="product-image-container">
          <img class="product-image"
            src="${product.image}">
        </div>
  
        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>
  
        <div class="product-rating-container">
          <img class="product-rating-stars"
            src="${product.getStarsUrl()}">
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>
  
        <div class="product-price">
          ${product.getPrice()}
        </div>
  
        <div class="product-quantity-container">
          <select class="js-quantity-selector-${product.id}">
            <option selected value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>
  
        ${product.extraInfoHtml()}
  
        <div class="product-spacer"></div>
  
        <div class="added-to-cart js-added-to-cart-${product.id}">
          <img src="images/icons/checkmark.png">
          Added
        </div>
  
        <button 
          data-product-id = "${product.id}"
          class="add-to-cart-button button-primary js-add-to-cart">
          Add to Cart
        </button>
      </div>
    `
  });
  document.querySelector('.js-products-grid').innerHTML = productsHTML;
  
  showingTotalCartQuantity();

  const addedMessageTimeOutIds = {};
  document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {

      const {productId} = button.dataset;
      
      addItemsToCart(productId);
      showingTotalCartQuantity();

      const addedMessageDiv = document.querySelector(`.js-added-to-cart-${productId}`);
      addedMessageDiv.classList.add('added-to-cart-show');
      const priviousTimeOutId = addedMessageTimeOutIds[productId];
      if(priviousTimeOutId) {
        clearTimeout(priviousTimeOutId);
      }
      let timeOutId;
      timeOutId = setTimeout(() => {
        addedMessageDiv.classList.remove('added-to-cart-show');
      }, 2000);
      addedMessageTimeOutIds[productId] = timeOutId;
    });
  });

  function showingTotalCartQuantity() {
    let totalItemsInCart = 0;
    cart.forEach((product) => {
      totalItemsInCart += product.quantity;
    });
    if(totalItemsInCart !== 0 ) {
      document.querySelector('.js-cart-quantity').innerText = totalItemsInCart;
    }
  };
};