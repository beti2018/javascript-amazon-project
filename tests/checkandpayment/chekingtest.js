import{remderordersummary} from '../../javascriptforamzon/checkandpayment/cheking.js';
import{renderpaymentsummary} from '../../javascriptforamzon/checkandpayment/paymentsummery.js';
import{lodfrmstorage , cart} from '../../data/cart.js';
import { loadproduct, loadproductfetch } from '../../data/products.js';

describe('testing remderordersummary',()=>{

  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  beforeAll((done) =>{
    loadproductfetch().then(()=>{
      done();
    });
  });

  beforeEach(() => {
    
 spyOn(localStorage, 'setItem');
   document.querySelector('.js-test-continer').innerHTML = `
      <div class="order-summary-js"></div>
      <div class="payment-summary"></div>
    `;
      
  
    spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([{
        productId: productId1,
      quantity: 2,
      deliveryOptionId: '1'
    },
    {
      productId:productId2 ,
      quantity: 1,
      deliveryOptionId: '2'
    }
            ]);
        });
        
      lodfrmstorage();
      remderordersummary();
  });
it ('display cart',()=>{
    expect(
    document.querySelectorAll('.js-testingcart-continer').length).toEqual(2);
     expect(
  document.querySelector(`.js-test-quantity-${productId1}`).textContent
).toContain('2');

expect(
  document.querySelector(`.js-test-quantity-${productId2}`).textContent
).toContain('1');
document.querySelector('.js-test-continer').innerHTML =''


});

it('removes a product',()=>{
 
      const deleteButton = document.querySelector(`.js-delete-but1-${productId1}`);
    deleteButton.click();
      expect(
    document.querySelectorAll('.js-testingcart-continer').length).toEqual(1);
    expect
    (document.querySelector (`.js-cart-${productId1}`)).toEqual(null);
    const beb = expect
    (document.querySelector (`.js-cart-${productId2}`)).not.toEqual(null);

expect(cart.length).toEqual(1);
expect(cart[0].productId).toEqual(productId2);
document.querySelector('.js-test-continer').innerHTML =''
});

    
    });