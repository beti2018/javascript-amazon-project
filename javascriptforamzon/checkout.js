import{cart, removefromcart} from '../data/cart.js';
import { products } from '../data/products.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import{deliveroptions} from '../data/deliveryoption.js';

const today = dayjs();
const datestring = today.format('dddd, MMMM  D');




let cartsummeryHTML = '';
cart.forEach ((item) => {
    const productId = item.productId;
   
    let machingproduct;
    products.forEach ((product) =>{
     if (product.id === productId){

        machingproduct = product;
     }
    });
    
       cartsummeryHTML +=  
         
       ` <div class="cart-item-container  js-cart-${machingproduct.id}">
            <div class="delivery-date">
              Delivery date: ${datestring}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${machingproduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                 ${machingproduct.name}
                </div>
                <div class="product-price">
                  ${(machingproduct.priceCents / 100).toFixed(2)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${item.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary  delete-but-js"
                  data-product-id= ${machingproduct.id}>
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryoptionHTML(machingproduct , cart)}
              </div>
            </div>
          </div> `;
     

});
function deliveryoptionHTML(machingproduct , cart){
  let html = '';
deliveroptions.forEach((deliveroption)=>{
  const today = dayjs();
  const deliveryDate = today.add(
    deliveroption.deliveryday, 'days'
  );
  const datestring = deliveryDate.format('dddd, MMMM  D');
  const pricestring = deliveroption.pricecents === 0
  ? 'FREE'
  :`$${(deliveroption.pricecents / 100).toFixed(2)} `
  const ischecked = deliveroptions.id === cart.deliveroptionId;
  
  html += 
 `                <div class="delivery-option">
                   <input type="radio"
                  ${ischecked ? 'checked': ''}
                    class="delivery-option-input"
                    name="delivery-option-${machingproduct.id}">
                   <div>
                     <div class="delivery-option-date">
                      ${datestring}
                     </div>
                     <div class="delivery-option-price">
                      ${pricestring}- Shipping
                     </div>
                   </div>
                  </div>`
});
return html;``
}
document.querySelector('.order-summary-js').innerHTML = 
cartsummeryHTML;
document.querySelectorAll('.delete-but-js').forEach((link) =>{
link.addEventListener('click', ()=>{
    const productId = link.dataset.productId;
    removefromcart(productId);
    
   const continer= document.querySelector(`.js-cart-${productId}`);

continer.remove();
  });

});