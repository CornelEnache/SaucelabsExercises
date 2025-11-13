/// <reference types="cypress" />
import { commonMethods } from '../../../support/PageObjects/Methods/commonMethods';
import { commonActions } from '../../../support/Helpers/commonActions';
import { routes } from '../../../fixtures/routes/routes';
import {
  productsPageSelectors,
  productsPageConstants,
} from '../../../support/PageObjects/Selectors/productsPage';
import {
  cartPageSelectors,
  cartPageConstants,
} from '../../../support/PageObjects/Selectors/cartPage';
import {
  checkoutPageSelectors,
  checkoutPageConstants,
} from '../../../support/PageObjects/Selectors/checkoutPage';
import {
  commonPageSelectors,
  commonConstants,
} from '../../../support/PageObjects/Selectors/commonSelectors';
import { checkoutFormData } from '../../../fixtures/testData/checkoutForms';
import { expectArrayToBeSorted } from '../../../support/Helpers/utils';

const common = new commonMethods();
const actions = new commonActions();
const route = new routes();
const productsSelectors = new productsPageSelectors();
const productsConstants = new productsPageConstants();
const cartSelectors = new cartPageSelectors();
const cartConstants = new cartPageConstants();
const checkoutSelectors = new checkoutPageSelectors();
const checkoutConstants = new checkoutPageConstants();
const commonSelectors = new commonPageSelectors();
const commonConstant = new commonConstants();

describe('Purchase product Regression Suite', () => {
  beforeEach(() => {
    //Login
    common.loginToApplication();
  });
  it('Check that the user is redirected to the products page after login', () => {
    // Check that the Title of the Products page is visible
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      productsConstants.productsPageTitle
    );
  });
  it('Check that the price of the product is not changed when added to the cart', function () {
    //Open the 1st product page
    actions.clickElementAtIndex(productsSelectors.inventoryItemName, 0);
    //Check the URL of the product Item page
    actions.checkPageContainingURL(route.inventoryItem);
    //Retrieve product price from product details page
    actions.retrieveInfoFromElement(
      productsSelectors.inventoryDetailsPrice,
      'productPrice'
    );
    //Add product to cart
    actions.clickElement(commonSelectors.addToCart);
    // Go to the cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Check the URL of the cart page
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.cart}`);
    // Check that the Title of the Add to Cart page is visible
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      cartConstants.cartPageTitle
    );
    //Verify that the price from the cart is the same as the product price
    cy.get('@productPrice').then((price) => {
      actions.checkElementHavingText(cartSelectors.cartItemPrice, price);
    });
  });
  it('Check that the shopping cart badge is updated when adding a product', () => {
    //Check that the cart bagde is not visible
    actions.checkNotExistingElement(commonSelectors.shoppingCartBadge);
    //Click on add to cart for the first product
    actions.clickElement(productsSelectors.addToCartBackpackButton);
    //Check that the cart badge is visible and has value 1
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '1');
    //Click on add to cart for the second product
    actions.clickElement(productsSelectors.addToCartTShirtButton);
    //Check that the cart badge is visible and has value 2
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '2');
  });
  it('Check that the shopping cart badge is updated when removing a product', () => {
    //Check that the cart bagde is not visible
    actions.checkNotExistingElement(commonSelectors.shoppingCartBadge);
    //Click on add to cart for the first product
    actions.clickElement(productsSelectors.addToCartBackpackButton);
    //Check that the cart badge is visible and has value 1
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '1');
    //Click on add to cart for the second product
    actions.clickElement(productsSelectors.addToCartTShirtButton);
    //Check that the cart badge is visible and has value 2
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '2');
    //Click on add to cart for the third product
    actions.clickElement(productsSelectors.addToCartBikeLightButton);
    //Check that the cart badge is visible and has value 3
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '3');
    //Remove Cart Bike product
    actions.clickElement(productsSelectors.removeBikeLightButton);
    //Check that the cart badge is visible and has value 2
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '2');
    //Remove Cart TShirt product
    actions.clickElement(productsSelectors.removeTShirtButton);
    //Check that the cart badge is visible and has value 1
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '1');
    //Remove Cart Backpack product
    actions.clickElement(productsSelectors.removeBackpackButton);
    //Check that the cart badge is not visible anymore
    actions.checkNotExistingElement(commonSelectors.shoppingCartBadge);
  });
  it('Check that the shopping cart badge is updated when removing a product from products page', () => {
    //Open the 1st product page
    actions.clickElementAtIndex(productsSelectors.inventoryItemName, 0);
    //Check the URL of the product Item page
    actions.checkPageContainingURL(route.inventoryItem);
    //Add product to cart
    actions.clickElement(commonSelectors.addToCart);
    //Check that the cart badge is visible and has value 1
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '1');
    //Go back to produscts Page
    actions.clickElement(commonSelectors.backTOHome);
    //Open the 2nd product page
    actions.clickElementAtIndex(productsSelectors.inventoryItemName, 1);
    //Check the URL of the product Item page
    actions.checkPageContainingURL(route.inventoryItem);
    //Add product to cart
    actions.clickElement(commonSelectors.addToCart);
    //Check that the cart badge is visible and has value 2
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '2');
    //Press Remove btn
    actions.clickElement(commonSelectors.removeItem);
    //Check that the cart badge is visible and has value 1
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '1');
  });
  it('Check that the products can be sorted by price', () => {
    let array: any = [];

    // 1# Sort alphabetically A-Z
    //Select sort dropdown option A-Z
    actions.selectOptionFromDropdownByText(
      commonSelectors.sortDropdown,
      commonConstant.sortDropdownAZOption
    );

    cy.get(productsSelectors.inventoryItem)
      .each(($parentElement) => {
        const foundName = $parentElement
          .find(productsSelectors.inventoryItemName)
          .text()
          .trim();
        array.push(foundName);
      })
      .then(() => {
        //Verify that the products are sorted A-Z
        expectArrayToBeSorted(array, 'alphabetical', 'asc');
        // Reuse the array
        array = [];
      });

    // 2# Sort alphabetically Z-A
    //Select sort dropdown option Z-A
    actions.selectOptionFromDropdownByText(
      commonSelectors.sortDropdown,
      commonConstant.sortDropdownZAOption
    );
    cy.get(productsSelectors.inventoryItem)
      .each(($parentElement) => {
        const foundName = $parentElement
          .find(productsSelectors.inventoryItemName)
          .text()
          .trim();
        array.push(foundName);
      })
      .then(() => {
        //Verify that the products are sorted Z-A
        expectArrayToBeSorted(array, 'alphabetical', 'desc');
        // Reuse the array
        array = [];
      });

    // 3# Sort by price Low to High
    //Select sort dropdown option Low to High
    actions.selectOptionFromDropdownByText(
      commonSelectors.sortDropdown,
      commonConstant.sortDropdownLOHIOption
    );
    cy.get(productsSelectors.inventoryItem)
      .each(($parentElement) => {
        const foundPrice = parseFloat(
          $parentElement
            .find(productsSelectors.inventoryItemPrice)
            .text()
            .trim()
            .replace('$', '')
        );
        array.push(foundPrice);
      })
      .then(() => {
        //Verify that the products are sorted Low to High
        expectArrayToBeSorted(array, 'numerical', 'asc');
        // Reuse the array
        array = [];
      });

    // // // 4# Sort by price High to Low
    // // //Select sort dropdown option High to Low
    actions.selectOptionFromDropdownByText(
      commonSelectors.sortDropdown,
      commonConstant.sortDropdownHILOOption
    );
    cy.get(productsSelectors.inventoryItem)
      .each(($parentElement) => {
        const foundPrice = parseFloat(
          $parentElement
            .find(productsSelectors.inventoryItemPrice)
            .text()
            .trim()
            .replace('$', '')
        );
        array.push(foundPrice);
      })
      .then(() => {
        //Verify that the products are sorted Low to High
        expectArrayToBeSorted(array, 'numerical', 'desc');
        // Reuse the array
        array = [];
      });
  });
  it('Check that the cart was kept after relogin', () => {
    //Check that the cart bagde is not visible
    actions.checkNotExistingElement(commonSelectors.shoppingCartBadge);
    //Click on add to cart for the first product
    actions.clickElement(productsSelectors.addToCartBackpackButton);
    //Check that the cart badge is visible and has value 1
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '1');
    //Click on add to cart for the second product
    actions.clickElement(productsSelectors.addToCartTShirtButton);
    //Check that the cart badge is visible and has value 2
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '2');
    //Click on add to cart for the third product
    actions.clickElement(productsSelectors.addToCartBikeLightButton);
    //Check that the cart badge is visible and has value 3
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '3');
    //Click on burger menu button
    actions.clickElement(commonSelectors.burgeraMenuButton);
    //Click on logout button
    actions.clickElement(commonSelectors.logoutBtn);
    //Login again
    common.loginToApplication();
    //Check that the cart badge is visible and has value 3
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '3');
  });
  it('Check that the cart items were deleted after resetting app state', () => {
    //Check that the cart bagde is not visible
    actions.checkNotExistingElement(commonSelectors.shoppingCartBadge);
    //Click on add to cart for the first product
    actions.clickElement(productsSelectors.addToCartBackpackButton);
    //Check that the cart badge is visible and has value 1
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '1');
    //Click on add to cart for the second product
    actions.clickElement(productsSelectors.addToCartTShirtButton);
    //Check that the cart badge is visible and has value 2
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '2');
    //Click on add to cart for the third product
    actions.clickElement(productsSelectors.addToCartBikeLightButton);
    //Check that the cart badge is visible and has value 3
    actions.checkElementHavingText(commonSelectors.shoppingCartBadge, '3');
    //Click on burger menu button
    actions.clickElement(commonSelectors.burgeraMenuButton);
    //Click on Reset App State button
    actions.clickElement(commonSelectors.resetAppStateBtn);
    //Check that the cart badge is not visible anymore
    actions.checkNotExistingElement(commonSelectors.shoppingCartBadge);
  });
  it('Check that the product details are shown in the cart', () => {
    //Open the 1st product page
    actions.clickElementAtIndex(productsSelectors.inventoryItemName, 0);
    //Check the URL of the product Item page
    actions.checkPageContainingURL(route.inventoryItem);
    //Retrieve product name from product details page
    actions.retrieveInfoFromElement(
      productsSelectors.inventoryItemName,
      'productName'
    );
    //Retrieve product description from product details page
    actions.retrieveInfoFromElement(
      productsSelectors.inventoryItemDescription,
      'productDescription'
    );
    //Retrieve product price from product details page
    actions.retrieveInfoFromElement(
      productsSelectors.inventoryDetailsPrice,
      'productPrice'
    );
    //Add product to cart
    actions.clickElement(commonSelectors.addToCart);
    // Go to the cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Verify that product has the same name in the cart
    cy.get('@productName').then((name) => {
      actions.checkElementHavingText(cartSelectors.cartItemName, name);
    });
    //Verify that product has the same description in the cart
    cy.get('@productDescription').then((description) => {
      actions.checkElementHavingText(
        cartSelectors.cartItemDescription,
        description
      );
    });
    //Verify that product has the same price in the cart
    cy.get('@productPrice').then((price) => {
      actions.checkElementHavingText(cartSelectors.cartItemPrice, price);
    });
    //Verify that the quantity is equal with 1
    actions.checkElementHavingText(cartSelectors.itemQuantity, '1');
  });
  it('Check the user navigation', () => {
    //1 - Navigation to product page from products page
    //Click on fisrt product tile
    actions.clickElementAtIndex(productsSelectors.inventoryItemName, 0);
    //Check the URL of the product Item page
    actions.checkPageContainingURL(route.inventoryItem);
    //Go back to products Page
    actions.clickElement(commonSelectors.backTOHome);
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.inventory}`);
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      productsConstants.productsPageTitle
    );

    //2 - Navigation to product page from cart page
    //Click on add to cart for the first product
    actions.clickElement(productsSelectors.addToCartBackpackButton);
    // Go to the cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Check the URL of the cart page
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.cart}`);
    //Click the title of the product in the cart
    actions.clickElement(cartSelectors.cartItemName);
    //Check the user is returned to the product page
    actions.checkPageContainingURL(
      `${Cypress.config().baseUrl}${route.inventoryItem}`
    );

    //3 - Navigation to cart -> checkout step one page -> checkout step two page -> checkout complete page -> products page
    // Go to the cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Check the URL of the cart page
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.cart}`);
    //Click on Checkout button
    actions.clickElement(cartSelectors.checkoutBtn);
    //Check the user is returned to the checkout step one page
    actions.checkPageHavingURL(
      `${Cypress.config().baseUrl}${route.checkoutStepOne}`
    );
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      checkoutConstants.checkoutPageTitle
    );
    common.fillInCheckoutForm(checkoutFormData.validData.validData);
    //Press Continue btn
    actions.clickElement(checkoutSelectors.continueBtn);
    actions.checkPageHavingURL(
      `${Cypress.config().baseUrl}${route.checkoutStepTwo}`
    );
    //Check the step 2 page url and title
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      checkoutConstants.checkoutStepTwoTitle
    );
    //Press finnish btn
    actions.clickElement(checkoutSelectors.finnishBtn);
    actions.checkPageHavingURL(
      `${Cypress.config().baseUrl}${route.checkoutComplete}`
    );
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      checkoutConstants.checkoutCompleteTitle
    );

    //Return to Products page
    actions.clickElement(commonSelectors.backTOHome);
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.inventory}`);
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      productsConstants.productsPageTitle
    );
  });
  it('Check the form validation from the cart - > the test will fail due to missing validations that should be added', () => {
    const data = checkoutFormData.errorData;
    const errorMessages = [
      checkoutConstants.validationErrorFirstName,
      checkoutConstants.validationErrorLastName,
      checkoutConstants.validationErrorZipCode,
      checkoutConstants.exampleValidationLongInputs,
      checkoutConstants.exampleValidationSpecialCharactersInputs,
    ];
    //Click on add to cart a product
    actions.clickElement(productsSelectors.addToCartBackpackButton);
    // open Cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Click on Checkout button
    actions.clickElement(cartSelectors.checkoutBtn);
    //Press Continue button without filling in the form
    actions.clickElement(checkoutSelectors.continueBtn);
    //Check the error icon visible for all fields
    actions.checkDisplayedElement(
      `${checkoutSelectors.firstName}~${commonSelectors.errorIcon}`
    );
    actions.checkDisplayedElement(
      `${checkoutSelectors.lastName}~${commonSelectors.errorIcon}`
    );
    actions.checkDisplayedElement(
      `${checkoutSelectors.zipCode}~${commonSelectors.errorIcon}`
    );
    actions.checkElementHavingText(
      commonSelectors.errorMessage,
      checkoutConstants.validationErrorFirstName
    );
    //Check the rest of the validations
    Object.values(data).forEach((dataItem, index) => {
      common.fillInCheckoutForm(dataItem);
      actions.clickElement(checkoutSelectors.continueBtn);
      //Check that the user remains on the checkout step one page
      actions.checkPageHavingURL(
        `${Cypress.config().baseUrl}${route.checkoutStepOne}`
      );
      //Check the error message
      actions.checkElementHavingText(
        commonSelectors.errorMessage,
        errorMessages[index]
      );
    });
  });
  it('Check that the form inputs are not saved after navigating away', () => {
    const emptyValue = '';
    //Click on add to cart a product
    actions.clickElement(productsSelectors.addToCartBackpackButton);
    // open Cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Click on Checkout button
    actions.clickElement(cartSelectors.checkoutBtn);
    //Verify that the error message is displayed for all mandatory fields
    common.fillInCheckoutForm(checkoutFormData.validData.validData);
    //Press cancel
    actions.clickElement(cartSelectors.cancelBtn);
    // open Cart
    actions.clickElement(cartSelectors.checkoutBtn);
    //Check That the inputs fileds are empty
    actions.checkInputValue(checkoutSelectors.firstName, emptyValue);
    actions.checkInputValue(checkoutSelectors.lastName, emptyValue);
    actions.checkInputValue(checkoutSelectors.zipCode, emptyValue);
  });
  it('Check the payment and shipping information', () => {
    const selectedProducts = [
      productsSelectors.addToCartBackpackButton,
      productsSelectors.addToCartBikeLightButton,
      productsSelectors.addToCartTShirtButton,
      productsSelectors.addToCartJacketButton,
      productsSelectors.addToCartOnesieButton,
      productsSelectors.addToCartRedTShirtButton,
    ];

    //Add Products to the cart
    common.addProducts(selectedProducts);
    //Retrieve all data from products added to cart
    let allProductsData: any[] = [];
    cy.get(productsSelectors.inventoryItem).each(($parentElement, index) => {
      const productInfo = {
        index: index,
        title: $parentElement
          .find(productsSelectors.inventoryItemName)
          .text()
          .trim(),
        description: $parentElement
          .find(productsSelectors.inventoryItemDescription)
          .text()
          .trim(),
        priceText: $parentElement
          .find(productsSelectors.inventoryItemPrice)
          .text()
          .trim(),
        priceNumber: parseFloat(
          $parentElement
            .find(productsSelectors.inventoryItemPrice)
            .text()
            .replace('$', '')
        ),
      };

      allProductsData.push(productInfo);
    });
    // Open Cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Click on Checkout button
    actions.clickElement(cartSelectors.checkoutBtn);
    //Fill in the form
    common.fillInCheckoutForm(checkoutFormData.validData.validData);
    //Press Continue btn
    actions.clickElement(checkoutSelectors.continueBtn);
    //Check the user is returned to the checkout step two page
    actions.checkPageHavingURL(
      `${Cypress.config().baseUrl}${route.checkoutStepTwo}`
    );
    //Check the page Title
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      checkoutConstants.checkoutStepTwoTitle
    );
    //AssertProduct Names, Description, Prices retrieved from products page are the same in the checkout step two page
    cy.then(() => {
      cy.get(checkoutSelectors.inventoryItem).each(($cartItem, index) => {
        cy.wrap($cartItem)
          .find(checkoutSelectors.inventoryItemName)
          .then(($itemName) => {
            expect($itemName.text().trim()).to.equal(
              allProductsData[index].title
            );
          });
        cy.wrap($cartItem)
          .find(checkoutSelectors.inventoryItemDescription)
          .then(($itemName) => {
            expect($itemName.text().trim()).to.equal(
              allProductsData[index].description
            );
          });
        cy.wrap($cartItem)
          .find(checkoutSelectors.inventoryItemPrice)
          .then(($itemName) => {
            expect($itemName.text().trim()).to.equal(
              allProductsData[index].priceText
            );
          });
        //Check also the quantity
        cy.wrap($cartItem)
          .find(checkoutSelectors.inventoryItemQuantity)
          .then(($itemName) => {
            expect($itemName.text().trim()).to.equal('1');
          });
      });

      const totalExpected = allProductsData.reduce(
        (sum, p) => sum + p.priceNumber,
        0
      );
      actions.checkElementHavingText(
        checkoutSelectors.subtotalPrice,
        `${checkoutConstants.subtotalLabel} $${totalExpected.toFixed(2)}`
      );
    });
  });
  it('Check that tax represents 8% rounded value of the total price of the delivery', () => {
    //Open the 1st product page
    actions.clickElementAtIndex(productsSelectors.inventoryItemName, 0);
    //Check the URL of the product Item page
    actions.checkPageContainingURL(route.inventoryItem);
    //Retrieve product name from product details page
    actions.retrieveInfoFromElement(
      productsSelectors.inventoryItemName,
      'productName'
    );
    //Retrieve product description from product details page
    actions.retrieveInfoFromElement(
      productsSelectors.inventoryItemDescription,
      'productDescription'
    );
    //Retrieve product price from product details page
    actions.retrieveInfoFromElement(
      productsSelectors.inventoryDetailsPrice,
      'productPrice'
    );
    //Add product to cart
    actions.clickElement(commonSelectors.addToCart);
    // Open Cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Verify that product has the same price in the cart
    cy.get('@productPrice').then((price) => {
      actions.checkElementHavingText(cartSelectors.cartItemPrice, price);
      //Click on Checkout button
      actions.clickElement(cartSelectors.checkoutBtn);
      //Fill in the form
      common.fillInCheckoutForm(checkoutFormData.validData.validData);
      //Press Continue btn
      actions.clickElement(checkoutSelectors.continueBtn);
      //Check the user is returned to the checkout step two page
      actions.checkPageHavingURL(
        `${Cypress.config().baseUrl}${route.checkoutStepTwo}`
      );

      //Check the page Title
      actions.checkElementHavingText(
        commonSelectors.pageTitle,
        checkoutConstants.checkoutStepTwoTitle
      );
      //Calculate the tax
      let expectedTax = 0.08 * parseFloat(price.toString().replace('$', ''));
      //Check the Tax Price
      actions.checkElementHavingText(
        checkoutSelectors.taxPrice,
        `${checkoutConstants.taxLabel} $${expectedTax.toFixed(2)}`
      );
      //Check the Total Price
      actions.checkElementHavingText(
        checkoutSelectors.totalPrice,
        `${checkoutConstants.summaryTotalLabel} $${(
          parseFloat(price.toString().replace('$', '')) + expectedTax
        ).toFixed(2)}`
      );
    });
  });
  it('Check the checkout complete screen - visual testing - Will fail if is runned with Electron or Firefox', () => {
    const selectedProducts = [
      productsSelectors.addToCartBackpackButton,
      productsSelectors.addToCartBikeLightButton,
    ];

    //Add Products to the cart
    common.addProducts(selectedProducts);
    // Go to the cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Check the URL of the cart page
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.cart}`);
    //The checkout button should be disabled if no products were added
    if (selectedProducts.length === 0) {
      actions.checkDisabledElement(cartSelectors.checkoutBtn);
    }
    //Click on Checkout button
    actions.clickElement(cartSelectors.checkoutBtn);
    //Check the user is returned to the checkout step one page
    actions.checkPageHavingURL(
      `${Cypress.config().baseUrl}${route.checkoutStepOne}`
    );
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      checkoutConstants.checkoutPageTitle
    );
    //Fill in the checkout form
    common.fillInCheckoutForm(checkoutFormData.validData.validData);
    //Press Continue btn
    actions.clickElement(checkoutSelectors.continueBtn);
    actions.checkPageHavingURL(
      `${Cypress.config().baseUrl}${route.checkoutStepTwo}`
    );
    //Check the step 2 page title
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      checkoutConstants.checkoutStepTwoTitle
    );
    //Press finnish btn
    actions.clickElement(checkoutSelectors.finnishBtn);
    actions.checkPageHavingURL(
      `${Cypress.config().baseUrl}${route.checkoutComplete}`
    );
    //Check the complete page title
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      checkoutConstants.checkoutCompleteTitle
    );
    //Check the thank you message
    actions.checkElementHavingText(
      checkoutSelectors.completeHeader,
      checkoutConstants.thankYouMessage
    );

    actions.checkElementHavingText(
      checkoutSelectors.completeText,
      checkoutConstants.orderCompleteTextMessage
    );

    // Take visual snapshot of the "Thank You" page
    cy.compareSnapshot('checkout-complete.png', { threshold: 0.2 });
  });
  it('Check that the user can successfully purchase a product', () => {
    const selectedProducts = [
      productsSelectors.addToCartBackpackButton,
      productsSelectors.addToCartBikeLightButton,
      productsSelectors.addToCartTShirtButton,
    ];
    common.purchaseProduct(selectedProducts);
  });
  it('Check if the user can make a order without products - negative case - This test is failed due to a wrong business case', () => {
    const selectedProducts = [];
    common.purchaseProduct(selectedProducts);
  });
  it('Check that the purchase is completed under 10 sec', () => {
    const selectedProducts = [
      productsSelectors.addToCartBackpackButton,
      productsSelectors.addToCartBikeLightButton,
      productsSelectors.addToCartTShirtButton,
    ];
    // Take the start time
    const startTime = Date.now();
    // Make the purhase
    common.purchaseProduct(selectedProducts);
    //Take the end time
    const endTime = Date.now();
    //calculate total time
    const totalTime = endTime - startTime;
    // Check that the total time is under 10 seconds
    cy.url()
      .should('include', route.inventory)
      .then(() => {
        expect(
          totalTime,
          'Purchase should complete under 10 seconds'
        ).to.be.lessThan(10000);
      });
  });
});
