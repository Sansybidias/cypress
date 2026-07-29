import {Given,When,Then} from "cypress-cucumber-preprocessor/steps"
import loginPom from "../pages/loginPom"

// Given('Sandy', () => {})
Given('G: je suis sur la page de login {string}', (s) => {
    cy.visit(s);
})

When('G: Je me connecte avec les id {string}', (s) => {
cy.fixture("jdd.json").then((users) =>{
        const data = users[s];
        loginPom.login(data.username, data.password)
    }) 
})

When('G: je clique sur le bouton Login', () => {
loginPom.clickB();
})

Then('G: le statut de la requete est {string}', (s) => {
 s==='success'
        ? cy.url().should('include', '/inventory.html')
        : loginPom.verifymsg().should('be.visible')
})

