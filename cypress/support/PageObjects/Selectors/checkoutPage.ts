export class checkoutPageSelectors {
  inventoryItem: string = '[data-test="inventory-item"]';
  inventoryItemName: string = '[data-test="inventory-item-name"]';
  inventoryItemDescription: string = '[data-test="inventory-item-desc"]';
  inventoryItemPrice: string = '[data-test="inventory-item-price"]';
  inventoryItemQuantity: string = '[data-test="item-quantity"]';
  subtotalPrice: string = '[data-test="subtotal-label"]';
  cartBadge: string = '.shopping_cart_badge';
  ponyImage: string = '[data-test="pony-express"]';
  orderCompleteHeader: string = '[data-test="complete-header"]';
  orderCompleteText: string = '[data-test="complete-text"]';
  firstName = '#first-name';
  lastName = '#last-name';
  zipCode = '#postal-code';
  continueBtn: string = '[data-test="continue"]';
  totalPrice: string = '[data-test="total-label"]';
  taxPrice: string = '[data-test="tax-label"]';
  cancelBtn: string = '[data-test="cancel"]';
  finnishBtn: string = '[data-test="finish"]';
  completeHeader: string = '[data-test="complete-header"]';
  completeText: string = '[data-test="complete-text"]';
}

export class checkoutPageConstants {
  checkoutPageTitle: string = 'Checkout: Your Information';
  checkoutStepTwoTitle: string = 'Checkout: Overview';
  thankYouMessage: string = 'Thank you for your order!';
  orderCompleteTextMessage: string =
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!';
  subtotalLabel: string = 'Item total:';
  taxLabel: string = 'Tax:';
  summaryTotalLabel: string = 'Total:';
  checkoutCompleteTitle: string = 'Checkout: Complete!';
  completeHeader: string = 'Thank you for your order!';
  completeText: string =
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!';
  validationErrorFirstName: string = 'Error: First Name is required';
  validationErrorLastName: string = 'Error: Last Name is required';
  validationErrorZipCode: string = 'Error: Postal Code is required';
  exampleValidationLongInputs: string =
    'Error: Input fields must not have more than 20 characters';
  exampleValidationSpecialCharactersInputs: string =
    'Error: Input fields must not contain special characters';
}
