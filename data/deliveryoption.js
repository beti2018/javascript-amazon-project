export const deliveroptions = [
  {
    id: 1,
    deliveryday: 7,
    pricecents: 0
  },
  {
    id: 2,
    deliveryday: 3,
    pricecents: 499
  },
  {
    id: 3,
    deliveryday: 1,
    pricecents: 999
  }
];

export function getdiliveryoption (deliveryOptionId){
  let deliveryOption;

        deliveroptions.forEach((option) => {
          if (String(option.id) === String(deliveryOptionId)) {
            deliveryOption = option;
          }
        });
        return deliveryOption ;
}