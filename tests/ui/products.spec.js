const { test, expect } = require('../../fixtures/base');

test.describe('Products @smoke', () => {
  test('shows the product list', async ({ productsPage }) => {
    await productsPage.open();
    await expect(productsPage.allProductsTitle).toBeVisible();
    expect(await productsPage.cards.count()).toBeGreaterThan(0);
  });

  for (const term of ['dress', 'tshirt', 'jeans']) {
    test(`search "${term}" returns results`, async ({ productsPage }) => {
      await productsPage.open();
      await productsPage.search(term);
      await expect(productsPage.searchedProductsTitle).toBeVisible();
      expect(await productsPage.cards.count()).toBeGreaterThan(0);
    });
  }

  test('search with a nonsense term returns nothing', async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.search('qwertyzxcv123');
    await expect(productsPage.searchedProductsTitle).toBeVisible();
    await expect(productsPage.cards).toHaveCount(0);
  });

  test('product page shows product details', async ({ productsPage, page }) => {
    await productsPage.open();
    await productsPage.openFirstProduct();
    await expect(page).toHaveURL(/product_details/);
    await expect(productsPage.detailsName).toBeVisible();
    for (const label of ['Category:', 'Availability:', 'Condition:', 'Brand:']) {
      await expect(productsPage.details.getByText(label)).toBeVisible();
    }
  });
});