import {renderOderSummary} from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import {cart, addToCart} from '/cart.js';
import {products} from '/products.js';
//import './cart-oop.js';
//import './backend-practice.js';
updateCheckoutQuantity();
renderPaymentSummary();
renderOderSummary();

function updateCheckoutQuantity(){
let cartQuantity=0;

  cart.forEach((cartItem)=>{
    cartQuantity+=cartItem.quantity;
  });

document.getElementById('checkout-count').innerHTML=`${cartQuantity} items`
}
