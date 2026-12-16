import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsTitle: Locator;
  readonly productNames: Locator;
  readonly cartModal: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsTitle = page.getByRole('heading', { name: 'Searched Products' });
    this.productNames = page.locator('.features_items .productinfo p');
    this.cartModal = page.locator('#cartModal');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = this.cartModal.getByRole('link', { name: 'View Cart' });
  }

  async goToProductsPage() {
    await this.page.goto('/products');
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await this.searchedProductsTitle.waitFor();
  }

  async addProductToCart(productName: string) {
    const product = this.page.locator('.product-image-wrapper').filter({ hasText: productName }).first();
    await product.hover();
    await product.locator('.product-overlay .add-to-cart').click();
    await this.cartModal.waitFor();
  }

  async clickContinueShopping() {
    await this.continueShoppingButton.click();
    await this.cartModal.waitFor({ state: 'hidden' });
  }

  async clickViewCart() {
    await this.viewCartLink.click();
    await this.page.waitForURL('**/view_cart');
  }
}
