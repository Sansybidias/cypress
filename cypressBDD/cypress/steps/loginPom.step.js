import {Given,When,Then} from "cypress-cucumber-preprocessor/steps"
import loginPom from "../pages/loginPom"

/*Given ('san', () =>{

})*/

Given('je vais sur le site {string}', (s) => {
  cy.visit(s);
})

When('je ecris le username {string}', (s) => {
  loginPom.enterU(s);
})

When('je mets le password {string}', (s) => {
    loginPom.enterP(s);
})

When('je vais sur le button Login', () => {
  loginPom.clickB();
})

Then('je suis sur la page {string}', (s) => {
    cy.url().should('include', s);
})

Then('un message erreur doit apparaitre', () => {
   loginPom.verifymsg().should('be.visible');
})



