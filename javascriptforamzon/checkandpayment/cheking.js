import {
  cart,
  removeFromCart,
  updateDeliveryOption
} from '../../data/cart.js';

import { products ,toeasyuse } from '../../data/products.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import { deliveroptions , getdiliveryoption } from '../../data/deliveryoption.js';
import {renderpaymentsummary} from './paymentsummery.js';


export function remderordersummary(){
      let cartSummaryHTML = '';

      cart.forEach((item) => {
        const productId = item.productId;
       
        
        const matchingProduct = toeasyuse(productId);

        
        const deliveryOptionId = item.deliveryOptionId;
          
         let deliveryOption =  getdiliveryoption(deliveryOptionId);

        

        // If no delivery option is found, use the first one.
        if (!deliveryOption) {
          deliveryOption = deliveroptions[0];
        }

        const today = dayjs();

        const deliveryDate = today.add(
          deliveryOption.deliveryday,
          'days'
        );

        const dateString = deliveryDate.format('dddd, MMMM D');

        cartSummaryHTML += `
          <div class="cart-item-container js-cart-${matchingProduct.id}
          js-testingcart-continer">
            <div class="delivery-date">
              Delivery date: ${dateString}
            </div>

            <div class="cart-item-details-grid">

              <img
                class="product-image"
                src="${matchingProduct.image}"
              >

              <div class="cart-item-details">

                <div class="product-name">
                  ${matchingProduct.name}
                </div>

                <div class="product-price">
                  $${(matchingProduct.priceCents / 100).toFixed(2)}
                </div>

                <div class="product-quantity
                js-test-quantity-${matchingProduct.id}">
                  <span>
                    Quantity:
                    <span class="quantity-label">
                      ${item.quantity}
                    </span>
                  </span>

                  <span class="update-quantity-link link-primary">
                    Update
                  </span>

                  <span
                    class="delete-quantity-link 
                    link-primary 
                    delete-but-js   
                    js-delete-but1-${matchingProduct.id}"
                    data-product-id="${matchingProduct.id}">
                    Delete
                  </span>

                </div>

              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>

                ${deliveryOptionHTML(matchingProduct, item)}

              </div>

            </div>
          </div>
        `;
      });

      function deliveryOptionHTML(matchingProduct, cartItem) {

        let html = '';

        deliveroptions.forEach((deliveryOption) => {

          const today = dayjs();

          const deliveryDate = today.add(
            deliveryOption.deliveryday,
            'days'
          );

          const dateString = deliveryDate.format('dddd, MMMM D');

          const priceString =
            deliveryOption.pricecents === 0
              ? 'FREE'
              : `$${(deliveryOption.pricecents / 100).toFixed(2)}`;

          const isChecked =
            String(deliveryOption.id) === String(cartItem.deliveryOptionId);

          html += `
            <div
              class="delivery-option js-delivery"
              data-product-id="${matchingProduct.id}"
              data-delivery-option-id="${deliveryOption.id}">

              <input
                type="radio"
                class="delivery-option-input"
                name="delivery-option-${matchingProduct.id}"
                ${isChecked ? 'checked' : ''}
              >

              <div>

                <div class="delivery-option-date">
                  ${dateString}
                </div>

                <div class="delivery-option-price">
                  ${priceString} - Shipping
                </div>

              </div>

            </div>
          `;
        });

        return html;
      }

      document.querySelector('.order-summary-js').innerHTML =
        cartSummaryHTML;

      document.querySelectorAll('.delete-but-js').forEach((link) => {

        link.addEventListener('click', () => {

          const productId = link.dataset.productId;

          removeFromCart(productId);

          const container =
            document.querySelector(`.js-cart-${productId}`);

          container.remove();
          renderpaymentsummary();
        });

      });

      document.querySelectorAll('.js-delivery').forEach((element) => {

        element.addEventListener('click', () => {

          const {
            productId,
            deliveryOptionId
          } = element.dataset;

          updateDeliveryOption(
            productId,
            deliveryOptionId
          );

          remderordersummary();
          renderpaymentsummary();
        });

      });
    }
    