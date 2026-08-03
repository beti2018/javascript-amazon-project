import {cart}from '../../data/cart.js'
import {toeasyuse} from '../../data/products.js';
import {getdiliveryoption} from '../../data/deliveryoption.js';

  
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
        
        
        const paymentsummryHTML =`
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (3):</div>
            <div class="payment-summary-money">$${(productpriceCent / 100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${(shippingpriceCent / 100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${(totalpriceCent / 100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${(taxpriceCent / 100).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${(lasttotal / 100).toFixed(2)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
        `;
 document.querySelector('.payment-summary').innerHTML = paymentsummryHTML;
}
