Feature: Ecommerce negative validations

  @Validation
  Scenario Outline: Placing the order
    Given a login to Ecommerce2222 application with "<username>" and "<password>"
    Then Verify error message is displayed

    Examples:

      | username                       | password  |
      | test123@automation.comNotExist | Password1 |
      | hola@hola.com                  | Password1 |
