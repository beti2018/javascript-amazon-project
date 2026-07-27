import{cart, removefromcart} from '../data/cart.js';
import { products } from '../data/products.js';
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
              Delivery date: Tuesday, June 21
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
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${machingproduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${machingproduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${machingproduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> `;
     

});
document.querySelector('.order-summary-js').innerHTML = cartsummeryHTML;
document.querySelectorAll('.delete-but-js').forEach((link) =>{
link.addEventListener('click', ()=>{
    const productId = link.dataset.productId;
    removefromcart(productId);
    
   const continer= document.querySelector(`.js-cart-${productId}`);

continer.remove();
  });

});