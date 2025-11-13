export class commonActions {
  navigateToUrl(url: string) {
    cy.visit(url);
  }
  fillInputField(selector: string, value: string) {
    cy.get(selector).clear();
    // Doar dacă value nu este gol
    if (value && value.trim() !== '') {
      cy.get(selector).type(value);
    }
  }

  clickElement(selector: string) {
    cy.get(selector).click();
  }
  clickElementAtIndex(selector: string, index: number) {
    cy.get(selector).eq(index).click();
  }

  retrieveInfoFromElement(selector: any, alias: any) {
    cy.get(selector)
      .invoke('text')
      .then((text) => {
        const cleanText = text.trim();
        cy.wrap(cleanText).as(alias);
      });
  }
  selectOptionFromDropdownByText(dropdown: string, optionText: string) {
    cy.get(dropdown).select(optionText);
  }

  checkDisplayedElement(elem: string) {
    cy.get(elem).should('be.visible');
  }
  checkElementNotVisible(elementLocator) {
    cy.get(elementLocator).should('not.be.visible');
  }
  checkNotExistingElement(elementLocator) {
    cy.get(elementLocator).should('not.exist');
  }

  checkPageHavingURL(url: string) {
    cy.url().should('eq', url);
  }
  checkDisabledElement(selector: string) {
    cy.get(selector).should('be.disabled');
  }
  checkPageContainingURL(url: string) {
    cy.url().should('include', url);
  }

  checkElementHavingText(elem: string, text: any) {
    cy.get(elem).should('have.text', text);
  }

  checkInputValue(elem: string, value: any) {
    cy.get(elem).should('have.value', value);
  }
}
