
import {cart, addToCart} from '/cart.js';
import {products} from '/products.js';



let productsHTML = ``;

products.forEach((product) => {
  productsHTML += `<div class="item-preview">
    <div class="item-container">
      <img class="product-image" src="${product.image}">
    </div>

    <div class="product-name-and-description .iimit-text-to-two-lines">
      ${product.name}
    </div>

    <div class="price-and-input-container">
      <div class="product-price">
      $${(product.priceCents / 100).toFixed(2)}
      </div>

      <div class="product-quantity-container">
        <select>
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
    </div>

    

    <div class="added-to-cart">
      <img src="/public/icons_and_logos/checkmark.png">
      Added
    </div>

    <button class="add-to-cart-button button-primary js-add-to-cart"
    data-product-id="${product.id}">
    Add to cart
    </button>
    </div>
    `;

});

document.querySelector('.js-products-grid').innerHTML = productsHTML;



function updateCartQuantity(){
  let cartQuantity=0;

  cart.forEach((cartItem)=>{
    cartQuantity+=cartItem.quantity;
  });

  document.querySelector('.cart-count').innerHTML=cartQuantity;
}

document.querySelectorAll('.js-add-to-cart')
  .forEach((button)=>{
    button.addEventListener('click', ()=>{
      const productId = button.dataset.productId;
      addToCart(productId);
      updateCartQuantity();
      
      

      

    });
  });