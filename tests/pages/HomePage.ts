// pages/HomePage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

  public static async initialize(page: Page): Promise<HomePage> {
    return new HomePage(page);
  }

  private constructor(page: Page) {
    super(page);
  }

  // ホーム画面を開き、表示されたことを確認する
  public async open() {
    await this.page.goto('/ja/index.html');
    await expect(this.page).toHaveURL(/index\.html/);
  }
}
