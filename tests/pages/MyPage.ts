// pages/MyPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  public readonly email: Locator;
  public readonly userName: Locator;
  public readonly rank: Locator;
  public readonly address: Locator;
  public readonly tel: Locator;
  public readonly gender: Locator;
  public readonly birthday: Locator;
  public readonly notification: Locator;

  public static async initialize(page: Page): Promise<MyPage> {
    return new MyPage(page);
  }

  private constructor(page: Page) {
    super(page);
    this.email = page.locator('#email');
    this.userName = page.locator('#username');
    this.rank = page.locator('#rank');
    this.address = page.locator('#address');
    this.tel = page.locator('#tel');
    this.gender = page.locator('#gender');
    this.birthday = page.locator('#birthday');
    this.notification = page.locator('#notification');
  }

  public async clickDeleteButton(){
    await this.page.getByRole('button', { name: '退会する' }).click();
  }  
}