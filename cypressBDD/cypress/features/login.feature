Feature: Authentification
    Background: 
        Given je suis sur le site "https://www.saucedemo.com/"
    @smoke
    Scenario:Login valide
        When je saisie le username "standard_user"
        And je saisie le password "secret_sauce"
        And je clique sur le button Login
        Then je suis redige vers la page "https://www.saucedemo.com/inventory.html"

        # Given moi
    Scenario: Login invalide
        When je saisie le username "standard_us"
        And je saisie le password "secret_sau"
        And je clique sur le button Login
        Then un message erreur doit etre affiche 
        
    
