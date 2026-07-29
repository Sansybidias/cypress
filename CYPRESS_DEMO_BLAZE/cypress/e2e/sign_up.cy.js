///<reference types='cypress'/>


describe('sing up Demoblaze', () => {

  
    beforeEach('setup', () => {
        cy.visit("https://www.demoblaze.com/");
    });

    // it('creer un nouveau compte', () => {
    //     cy.get('#signin2').click()
    //     cy.get('#sign-username').type("sandytest")
    //     cy.get('#sign-password').type("sandytest")
    //     cy.contains("button", "Sign up").click();
    //     cy.on('window:alert', (msg) =>{
    //         expect(msg).equal("Sign up successful.");
    //     })
    // });

    // it('connexion sur la page DemoBlaze ', () => {
    //     cy.get('#login2').click();
    //     cy.get('#loginusername').type("sandytest");
    //     cy.get('#loginpassword').type("sandytest");
    //     cy.contains("button", "Log in").click();
    //     cy.get('#nameofuser').should('be.visible').and('contain','Welcome sandytest');

    // });

    const username = "sandy" + Date.now();
    const password = "Bidias" + Date.now();

    it('Sign up données aléatoires ', () => {
        cy.intercept ('POST', '**/signup').as('signup')         //les données sont a recuperer sur la partie network sur la page inspection du site 
        cy.get('#signin2').click()
        cy.get('#sign-username').type(username,{force:true})
        cy.get('#sign-password').type(password,{force:true})
        cy.contains("button", "Sign up").click();
        cy.on('window:alert', (msg) =>{
            expect(msg).equal("Sign up successful.");
        })
        // cy.wait(5000); 
        cy.wait('@signup');
    });

    
     it('connexion avec les données aléatoires sur la page DemoBlaze ', () => {
     
        cy.get('#login2').click();
        cy.get('#loginusername').type(username,{force:true});
        cy.get('#loginpassword').type(password,{force:true});
        cy.contains("button", "Log in").click();
        // cy.get('#nameofuser').should('contain',username);
        cy.contains(`Welcome ${username}`).should('be.visible')

        cy.contains('a', "Phones").click();
        cy.contains('.hrefch', 'Samsung galaxy s6').click();
        //cy.get('.hrefch').contains('Samsung galaxy s6').click();
        cy.url().should('include','prod.html?idp_=1');



        cy.contains('a', "Add to cart").click();
        cy.on('window:alert', (msg) =>{
            expect(msg).equal("Product added.");
        })
        cy.contains('.nav-link', 'Cart').click();
        cy.url().should('include','cart.html');


        cy.get(".success").should("contain", "Samsung galaxy s6");
        cy.contains('button','Place Order').click();
        cy.get('#name').type("sandy");
        cy.get('#country').type("France");
        cy.get('#city').type("sandy");
        cy.get('#card').type("651651981659");
        cy.get('#month').type("07");
        cy.get('#year').type("2026");

        cy.contains('button', 'Purchase').click();

        cy.get(".sweet-alert").should("be.visible").and("contain","Thank you for your purchase!");




        cy.url().should('include','cart.html');





    });


});
