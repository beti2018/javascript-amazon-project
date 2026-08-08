import {remderordersummary} from './checkandpayment/cheking.js';
import {renderpaymentsummary} from './checkandpayment/paymentsummery.js';
import { loadproduct } from '../data/products.js';
//import '../data/cart-class.js';
//import '..//data/backend-practice.js';
loadproduct(() => {
remderordersummary();
renderpaymentsummary();
});
