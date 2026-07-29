Feature: Authentification sur saucedemo
    Background: 
        Given je vais sur le site "https://www.saucedemo.com/"
    @smoke
    Scenario: Login valide
        When je ecris le username "standard_user"
        And je mets le password "secret_sauce"
        And je vais sur le button Login
        Then je suis sur la page "https://www.saucedemo.com/inventory.html"

        # Given moi
    Scenario: Login invalide
        When je ecris le username "standard_us"
        And je mets le password "secret_sau"
        And je vais sur le button Login
        Then un message erreur doit apparaitre 

    # Given san

            
