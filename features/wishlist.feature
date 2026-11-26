Feature: Wishlist functionality

  Scenario: Verify adding a product to wishlist
    Given I open the Demo Web Shop for wishlist
    When I login with registered credentials
    And I navigate to the Books category
    And I add a book to the wishlist
    Then I should see the selected book in my wishlist