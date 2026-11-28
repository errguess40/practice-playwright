// pages/SignupPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

// 性別の選択肢と、セレクトボックスのvalueの対応
const GENDER_VALUES = {
  notAnswered: '0',
  male: '1',
  female: '2',
  others: '9',
} as const;

export type Gender = keyof typeof GENDER_VALUES;

export class SignupPage extends BasePage {
  public readonly emailMessage: Locator;
  public readonly passwordMessage: Locator;
  public readonly passwordConfirmationMessage: Locator;
  public readonly usernameMessage: Locator;
  public readonly telMessage: Locator;
  public readonly birthdayMessage: Locator;

  public static async initialize(page: Page): Promise<SignupPage> {
    // 会員登録フォームの submit イベント（入力チェック）が登録されるまで待つ
    // 登録前に送信するとフォームが novalidate のため入力チェックなしで送信されてしまう
    await page.waitForFunction(() => {
      const $ = (window as any).jQuery;
      const form = document.getElementById('signup-form');
      return !!($ && form && $._data(form, 'events')?.submit);
    });
    return new SignupPage(page);
  }

  private constructor(page: Page) {
    super(page);
    this.emailMessage = page.locator('#email ~ .invalid-feedback');
    this.passwordMessage = page.locator('#password ~ .invalid-feedback');
    this.passwordConfirmationMessage = page.locator('#password-confirmation ~ .invalid-feedback');
    this.usernameMessage = page.locator('#username ~ .invalid-feedback');
    this.telMessage = page.locator('#tel ~ .invalid-feedback');
    this.birthdayMessage = page.locator('#birthday ~ .invalid-feedback');
  }

  public async fillEmail(email: string) {
    await this.page.locator('#email').fill(email);
  }

  public async fillPassword(password: string) {
    await this.page.locator('#password').fill(password);
  }

  public async fillPasswordConfirmation(password: string) {
    await this.page.locator('#password-confirmation').fill(password);
  }

  public async fillUsername(username: string) {
    await this.page.locator('#username').fill(username);
  }

  public async checkRankPremium() {
    await this.page.locator('#rank-premium').check();
  }

  public async checkRankNormal() {
    await this.page.locator('#rank-normal').check();
  }

  public async fillAddress(address: string) {
    await this.page.locator('#address').fill(address);
  }

  public async fillTel(tel: string) {
    await this.page.locator('#tel').fill(tel);
  }

  public async selectGender(gender: Gender) {
    await this.page.locator('#gender').selectOption(GENDER_VALUES[gender]);
  }

  public async fillBirthday(birthday: string) {
    await this.page.locator('#birthday').fill(birthday);
  }

  public async checkNotification() {
    await this.page.locator('#notification').check();
  }

  public async clickSubmitButton() {
    await this.page.getByRole('button', { name: '登録' }).click();
  }
}
