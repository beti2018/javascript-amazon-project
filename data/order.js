export const orders = JSON.parse(localStorage.getItem('orders'))|| [];

function addorder(order){
orders.unshift();
}
function savetostorage(){
    localStorage.setItem('orders',JSON.stringify(orders));
}