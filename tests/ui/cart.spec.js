const { test, expect } = require('../../fixtures/base');

test.describe('Cart', () => {
  test('empty cart shows a message', async ({ cartPage }) => {
    await cartPage.open();
    await expect(cartPage.emptyMessage).toBeVisible();
  });

  test('adds a product to the cart', async ({ productsPage, cartPage }) => {
    await productsPage.open();
    const name = await productsPage.getProductName(0);
    await productsPage.addToCart(0);
    await productsPage.viewCartLink.click();

    await expect(cartPage.rows).toHaveCount(1);
    await expect(cartPage.productByName(name)).toBeVisible();
  });

  test('adds two products and shows both', async ({ productsPage, cartPage }) => {
    await productsPage.open();
    const first = await productsPage.getProductName(0);
    const second = await productsPage.getProductName(1);

    await productsPage.addToCart(0);
    await productsPage.continueShoppingButton.click();
    await productsPage.addToCart(1);
    await productsPage.viewCartLink.click();

    await expect(cartPage.rows).toHaveCount(2);
    await expect(cartPage.productByName(first)).toBeVisible();
    await expect(cartPage.productByName(second)).toBeVisible();
  });

  test('removes a product from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.open();
    const name = await productsPage.getProductName(0);
    await productsPage.addToCart(0);
    await productsPage.viewCartLink.click();
    await expect(cartPage.productByName(name)).toBeVisible();

    await cartPage.deleteProduct(name);
    await expect(cartPage.emptyMessage).toBeVisible();
  });
});