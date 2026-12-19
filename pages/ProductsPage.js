const { BasePage } = require('./BasePage');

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
}

module.exports = { ProductsPage };