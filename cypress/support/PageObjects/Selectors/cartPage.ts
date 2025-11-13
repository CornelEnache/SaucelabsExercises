export class cartPageSelectors {
  cartItemName: string = '[data-test="inventory-item-name"]';
  cartItemDescription: string = '[data-test="inventory-item-desc"]';
  cartItemPrice: string = '[data-test="inventory-item-price"]';
  continueShoppingBtn: string = '[data-test="continue-shopping"]';
  checkoutBtn: string = '[data-test="checkout"]';
  cancelBtn: string = '[data-test="cancel"]';
  itemQuantity: string = '[data-test="item-quantity"]';
  finishBtn: string = '[data-test="finish"]';
}

export class cartPageConstants {
  cartPageTitle: string = 'Your Cart';
  paymentInfoLabel: string = 'Payment Information:';
  paymentInfoValue: string = 'SauceCard #31337';
  shippingInfoLabel: string = 'Shipping Information:';
  shippingInfoValue: string = 'Free Pony Express Delivery!';
  totalPriceLabel: string = 'Price Total';
}
