import {cart}from '../../data/cart.js'
import {toeasyuse} from '../../data/products.js';
import {getdiliveryoption} from '../../data/deliveryoption.js';
import{addorder}from '../../data/order.js';

  
export function renderpaymentsummary(){
  let productpriceCent = 0;
  let shippingpriceCent = 0;
    cart.forEach((cartItem) => {
        const product = toeasyuse(cartItem.productId);
        productpriceCent += product.priceCents* cartItem.quantity;
        const deliveryOption = getdiliveryoption (cartItem.deliveryOptionId) ;
        shippingpriceCent += deliveryOption.pricecents;
        
    });
        const totalpriceCent = productpriceCent + shippingpriceCent ;
        const taxpriceCent = (totalpriceCent * 0.1);
        const lasttotal = totalpriceCent + taxpriceCent;
        


let cartQuantity = 0;
cart.forEach ( (item) =>{
    cartQuantity += item.quantity;
   
 });
 



        const paymentsummryHTML =`
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div> Items (${cartQuantity}):</div>
            <div class="payment-summary-money">$${(Math.round(productpriceCent) / 100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${(Math.round(shippingpriceCent) / 100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${(Math.round(totalpriceCent) / 100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${(Math.round(taxpriceCent) / 100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${(Math.round(lasttotal) / 100).toFixed(2)}</div>
          </div>

          <button class="place-order-button button-primary   js-place-order">
            Place your order
          </button>
        `;
 document.querySelector('.payment-summary').innerHTML = paymentsummryHTML;
 document.querySelector('.js-place-order').addEventListener('click',async()=>{
  try{
    const response = await fetch('https://supersimplebackend.dev/orders', {
    method:'POST',
    headers:{
      'Content-Type':'appllcation/json'
    },
    body:JSON.stringify({
      cart: cart
    })
  });
  const order = await response.JSON();
  addorder(order);
  
  } catch(error){
 console.log('error');
  }

  window.location.href= 'orders.html';
  });
}
