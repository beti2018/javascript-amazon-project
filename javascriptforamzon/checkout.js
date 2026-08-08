import {remderordersummary} from './checkandpayment/cheking.js';
import {renderpaymentsummary} from './checkandpayment/paymentsummery.js';
import { loadproduct } from '../data/products.js';
import { loadCart } from '../data/cart.js';
//import '../data/cart-class.js';
//import '..//data/backend-practice.js';




Promise.all([
new Promise((resolve) => {
    loadproduct(() => {
        resolve();
    });
}),

new Promise((resolve) => {
    loadCart(() => {
        resolve();
    });
    })
   
]).then (()=>{
    remderordersummary();
    renderpaymentsummary();
});



