import { loginPageSelectors } from '../Selectors/loginPage';
import {
  checkoutPageSelectors,
  checkoutPageConstants,
} from '../Selectors/checkoutPage';
import { commonPageSelectors } from '../Selectors/commonSelectors';
import { commonActions } from '../../../support/Helpers/commonActions';
import { User } from '../../../fixtures/types/user';
import { formData } from '../../../fixtures/types/form';
import { checkoutFormData } from '../../../fixtures/testData/checkoutForms';
import { routes } from '../../../fixtures/routes/routes';
import { productsPageConstants } from '../../../support/PageObjects/Selectors/productsPage';
import { cartPageSelectors } from '../../../support/PageObjects/Selectors/cartPage';

const route = new routes();
const actions = new commonActions();
const productsConstants = new productsPageConstants();
const cartSelectors = new cartPageSelectors();
const checkoutSelectors = new checkoutPageSelectors();
const checkoutConstants = new checkoutPageConstants();
const commonSelectors = new commonPageSelectors();
const loginSelectors = new loginPageSelectors();
const loginUser: User = {
  username: Cypress.env('username'),
  password: Cypress.env('password'),
};

export class commonMethods {
  loginToApplication(user: User = loginUser) {
    actions.navigateToUrl('/');
    cy.get(loginSelectors.usernameInput).clear().type(user.username);
    cy.get(loginSelectors.passwordInput).clear().type(user.password);
    cy.get(loginSelectors.loginButton).click();
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.inventory}`);
  }
  fillInCheckoutForm(
    formData: formData = checkoutFormData.validData.validData
  ) {
    actions.fillInputField(checkoutSelectors.firstName, formData.firstName);
    actions.fillInputField(checkoutSelectors.lastName, formData.lastName);
    actions.fillInputField(checkoutSelectors.zipCode, formData.zipCode);
  }

  addProducts(products: string[]) {
    // Check that the Title of the Products page is visible
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      productsConstants.productsPageTitle
    );
    products.forEach((product) => {
      actions.clickElement(product);
    });
    //Check the shopping badge only if products were added
    if (products.length > 0) {
      actions.checkElementHavingText(
        commonSelectors.shoppingCartBadge,
        products.length.toString()
      );
    }
  }

  purchaseProduct(
    products: string[],
    formData: formData = checkoutFormData.validData.validData
  ) {
    //Add Products to the cart
    this.addProducts(products);
    // Go to the cart
    actions.clickElement(commonSelectors.shoppingCart);
    //Check the URL of the cart page
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.cart}`);
    //The checkout button should be disabled if no products were added
    if (products.length === 0) {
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
    this.fillInCheckoutForm(formData);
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
    //Return to Products page
    actions.clickElement(commonSelectors.backTOHome);
    actions.checkPageHavingURL(`${Cypress.config().baseUrl}${route.inventory}`);
    actions.checkElementHavingText(
      commonSelectors.pageTitle,
      productsConstants.productsPageTitle
    );
  }
}
