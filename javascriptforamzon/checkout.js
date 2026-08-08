import {remderordersummary} from './checkandpayment/cheking.js';
import {renderpaymentsummary} from './checkandpayment/paymentsummery.js';
import { loadproductfetch } from '../data/products.js';
import { loadCart } from '../data/cart.js';
//import '../data/cart-class.js';
//import '..//data/backend-practice.js';

async function loadpage(){
    try{
    await loadproductfetch();
    await new Promise((resolve, reject) => {
    loadCart(() => {
        resolve();
        reject('error3');
    });
    });
    }catch(error)  {
  console.log('error');
    }
   


    remderordersummary();
    renderpaymentsummary();
}
loadpage();

/*

Promise.all([
    loadproductfetch() ,

new Promise((resolve) => {
    loadCart(() => {
        resolve();
    });
    })
   
]).then (()=>{
    remderordersummary();
    renderpaymentsummary();
});

*/

