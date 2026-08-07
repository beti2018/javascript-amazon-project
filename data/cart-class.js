class  Cart {
cartItems ;
#localstoragekey;

constructor(localstoragekey){
    this.localstoragekey= localstoragekey ;
    this.#lodfrmstorage();

}

#lodfrmstorage() {
  this.cartItems = JSON.parse(localStorage.getItem(this.#localstoragekey));

if (!this.cartItems) {
  this.cartItems = [
    {
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    },
    {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }
  ];
  this.saveToStorage();
}  
}



saveToStorage() {
  localStorage.setItem(this.#localstoragekey, JSON.stringify(this.cartItems));
}



addid(productId) { 
   let matchingitem; 
   this.cartItems.forEach ( (item) =>{ 
   if (productId === item.productId ){ 
   matchingitem = item; } }); 
   if (matchingitem)
   { matchingitem.quantity += 1; } 
   else{ this.cartItems.push({ 
   productId : productId ,
   quantity: 1, 
   deliveroptionsId: 1 }); } 

  this.saveToStorage();

}


removeFromCart(productId) {

  const newCart = [];

  this.cartItems.forEach((cartItem) => {

    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }

  });


  this.cartItems = newCart;

  this.saveToStorage();

}



updateDeliveryOption(productId, deliveryOptionId) {

  let matchingItem;

  this.cartItems.forEach((item) => {

    if (item.productId === productId) {
      matchingItem = item;
    }

  });


  if (matchingItem) {

    matchingItem.deliveryOptionId = deliveryOptionId;

    this.saveToStorage();

  }

}

}

const cart = new Cart('cart-oop');
const businessCart =  newCart('cart- business');

console.log(cart);
console.log(businessCart);










