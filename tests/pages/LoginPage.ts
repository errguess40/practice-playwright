// pages/LoginPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  public readonly emailMessage: Locator;
  public readonly passwordMessage: Locator;

  public static async initialize(page: Page): Promise<LoginPage> {
    return new LoginPage(page);
  }

  private constructor(page: Page) {
    super(page);
    this.emailMessage = page.locator('#email-message');
    this.passwordMessage = page.locator('#password-message');
  }

  public async fillEmail(email: string){
    await this.page.fill('#email',email);
  }

  public async fillPassword(password: string){
    await this.page.fill('#password',password);
  }

  public async clickLoginButton(){
    await this.page.click('#login-button');
  }

  // メールアドレス・パスワードを入力してログインボタンをクリックする
  public async login(email: string, password: string){
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }
}
