Feature: User Registration

  @Registration
  Scenario: Verify successful user registration
    Given I navigate to the Demo Web Shop application
    When I click on the Register link
    And I select gender
    And I enter registration details
    And I click the Register button
    Then I should see registration success message