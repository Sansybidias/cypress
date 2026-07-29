Feature: Authentification avec jeu de données 
    Background:
        Given G: je suis sur la page de login "https://www.saucedemo.com/"
    @smoke
    Scenario Outline: Login with jdd
        When G: Je me connecte avec les id "<jdd>" 
        And G: je clique sur le bouton Login
        Then G: le statut de la requete est "<result>"
        
        # Given Sandy

    Examples:
    |jdd            |result |
    |valid_user01   |success|
    |invalid_user01 |failure|
    |valid_user02   |success|
    |invalid_user02 |failure|
    |valid_user03   |success|
    |invalid_user03 |failure|