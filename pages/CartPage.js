const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.table = page.locator('#cart_info_table');
    this.rows = this.table.getByRole('row').filter({ has: page.locator('.cart_description') });
    this.prices = this.rows.locator('.cart_price');
    this.quantities = this.rows.locator('.cart_quantity');
    this.totals = this.rows.locator('.cart_total');
    this.emptyMessage = page.getByText('Cart is empty!');
  }

  async open() {
    await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
  }

  productByName(name) {
    return this.table.getByRole('link', { name, exact: true });
  }

   async deleteProduct(name) {
    const row = this.rows.filter({
      has: this.page.getByRole('link', { name, exact: true }),
    });
    await row.locator('.cart_delete a').click();
  }
}

module.exports = { CartPage };