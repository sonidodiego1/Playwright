Feature: Ecommerce validations

    @Regression
    Scenario: Placing the order
        Given a login to Ecommerce application with "test123@automation.com" and "!Password1"
        When Add "ZARA COAT 3" to Cart
        Then Verify "ZARA COAT 3" is displayed in the cart
        When Enter valid details and Place the order
        Then Verify order is present in order history


    @Validation
    Scenario Outline: Placing the order
        Given a login to Ecommerce2222 application with "<username>" and "<password>"
        Then Verify error message is displayed

        Examples:

            | username                       | password  |
            | test123@automation.comNotExist | Password1 |
            | hola@hola.com                  | Password1 |