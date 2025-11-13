export class productsPageSelectors {
  inventoryItem: string = '[data-test="inventory-item"]';
  inventoryItemName: string = '[data-test="inventory-item-name"]';
  inventoryItemPrice: string = '.inventory_item_price';
  inventoryItemDescription: string = '[data-test="inventory-item-desc"]';
  inventoryDetailsPrice: string = '.inventory_details_price';
  itemPrice: string = '[data-test="inventory-item-price"]';
  backPackItem: string = '[data-test="item-4-title-link"]';
  addToCartBackpackButton: string = '#add-to-cart-sauce-labs-backpack';
  removeBackpackButton: string = '#remove-sauce-labs-backpack';
  tShirtItem: string = '[data-test="item-1-title-link"]';
  addToCartTShirtButton: string = '#add-to-cart-sauce-labs-bolt-t-shirt';
  removeTShirtButton: string = '#remove-sauce-labs-bolt-t-shirt';
  bikeLightItem: string = '[data-test="item-0-title-link"]';
  addToCartBikeLightButton: string = '#add-to-cart-sauce-labs-bike-light';
  removeBikeLightButton: string = '#remove-sauce-labs-bike-light';
  jacketItem: string = '[data-test="item-5-title-link"]';
  addToCartJacketButton: string = '#add-to-cart-sauce-labs-fleece-jacket';
  removeJacketButton: string = '#remove-sauce-labs-fleece-jacket';
  onesieItem: string = '[data-test="item-2-title-link"]';
  addToCartOnesieButton: string = '#add-to-cart-sauce-labs-onesie';
  removeOnesieButton: string = '#remove-sauce-labs-onesie';
  redTShirtItem: string = '[data-test="item-3-title-link"]';
  addToCartRedTShirtButton: string =
    '[name="add-to-cart-test.allthethings()-t-shirt-(red)"]';
  removeRedTShirtButton: string =
    '[name="remove-test.allthethings()-t-shirt-(red)"]';
}

export class productsPageConstants {
  productsPageTitle: string = 'Products';
  tShirtName: string = 'Sauce Labs Bolt T-Shirt';
  tShirtDescription: string =
    'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.';
  tShirtPrice: string = '$15.99';
  redTShirtName: string = 'Test.allTheThings() T-Shirt (Red)';
  redtShirtDescription: string =
    'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.';
  redTShirtPrice: string = '$15.99';
  onesieName: string = 'Sauce Labs Onesie';
  onesieDescription: string =
    "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.";
  onesiePrice: string = '$7.99';
}
