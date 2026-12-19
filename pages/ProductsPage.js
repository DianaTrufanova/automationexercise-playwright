const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.allProductsTitle = page.getByRole('heading', { name: 'All Products' });
    this.searchedProductsTitle = page.getByRole('heading', { name: 'Searched Products' });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');

    // one card = image, price, name + "View Product" link
    this.cards = page.locator('.product-image-wrapper');
    this.cardNames = page.locator('.single-products .productinfo p');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = page.locator('.modal-content').getByRole('link', { name: 'View Cart' });

    // product details page
    this.details = page.locator('.product-information');
    this.detailsName = this.details.locator('h2');
  }

  async open() {
    await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
  }

  async search(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async openFirstProduct() {
    await this.cards.first().getByRole('link', { name: 'View Product' }).click();
  }

  async addToCart(index) {
    const card = this.cards.nth(index);
    await expect(async () => {
      // center the card so no header or title overlaps the overlay button
      await card.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await card.hover();
      await card.locator('.product-overlay .add-to-cart').click();
      await expect(this.page.locator('.modal-content')).toBeVisible({ timeout: 5000 });
    }).toPass({ timeout: 20000 });
  }

  async getProductName(index) {
    return (await this.cardNames.nth(index).textContent()).trim();
  }
}

module.exports = { ProductsPage };