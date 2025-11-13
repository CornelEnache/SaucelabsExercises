export class commonPageSelectors {
  removeItem: string = '[data-test="remove"]';
  addToCart: string = '#add-to-cart';
  backTOHome: string = '#back-to-products';
  shoppingCart: string = '[data-test="shopping-cart-link"]';
  shoppingCartBadge: string = '[data-test="shopping-cart-badge"]';
  pageTitle: string = '[data-test="title"]';
  burgeraMenuButton: string = '.bm-burger-button';
  logoutBtn: string = '[data-test="logout-sidebar-link"]';
  resetAppStateBtn: string = '[data-test="reset-sidebar-link"]';
  errorIcon: string = '[data-icon="times-circle"]';
  errorMessage: string = '[data-test="error"]';
  sortDropdown: string = '.product_sort_container';
}
export class commonConstants {
  sortDropdownAZOption: string = 'Name (A to Z)';
  sortDropdownZAOption: string = 'Name (Z to A)';
  sortDropdownLOHIOption: string = 'Price (low to high)';
  sortDropdownHILOOption: string = 'Price (high to low)';
}
