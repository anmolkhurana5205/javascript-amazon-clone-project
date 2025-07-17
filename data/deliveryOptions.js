import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

export const deliveryOptions = [{
  id : '1',
  deliveryDays : 7,
  deliveryPriceCents : 0
}, {
  id : '2', 
  deliveryDays : 3, 
  deliveryPriceCents : 499
}, {
  id : '3', 
  deliveryDays : 1, 
  deliveryPriceCents : 999
}];

export function findingMatchingDeliveryOption(deliveryOptionId) {
  let matchingDeliveryOption;
  deliveryOptions.forEach((deliveryOption) => {
    if(deliveryOptionId === deliveryOption.id) {
      matchingDeliveryOption = deliveryOption;
    }
  });
  return matchingDeliveryOption;
}

export function calculateDeliveryDate(days) {
  const today = dayjs();
  const deliveryDate = today.add(days, "days");
  const deliveryDay = deliveryDate.format('dddd');
  if (deliveryDay === "Saturday") {
    return deliveryDate.add(2, "days").format('dddd, MMMM D');
  }
  else if (deliveryDay === "Sunday") {
    return deliveryDate.add(1, "days").format('dddd, MMMM D');
  }
  else {
    return deliveryDate.format('dddd, MMMM D');
  }
}