// pages/ReservePage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ReservePage extends BasePage {
  public readonly dateMessage: Locator;
  public readonly termMessage: Locator;
  public readonly headCountMessage: Locator;
  public readonly usernameMessage: Locator;

  public static async initialize(page: Page): Promise<ReservePage> {
    // 予約ページの初期値設定（非同期）が完了するまで待つ
    await expect(page.locator('#submit-button')).toBeEnabled();
    return new ReservePage(page);
  }

  private constructor(page: Page) {
    super(page);
    this.dateMessage = page.locator('#date ~ .invalid-feedback');
    this.termMessage = page.locator('#term ~ .invalid-feedback');
    this.headCountMessage = page.locator('#head-count ~ .invalid-feedback');
    this.usernameMessage = page.locator('#username ~ .invalid-feedback');
  }

  public async fillDate(date: string) {
    await this.page.locator('#date').clear();
    await this.page.locator('#date').fill(date);
  }

  public async fillTerm(term: string) {
    await this.page.locator('#term').clear();
    await this.page.locator('#term').fill(term);
  }

  public async fillHeadCount(headCount: string) {
    await this.page.locator('#head-count').clear();
    await this.page.locator('#head-count').fill(headCount);
  }

  public async checkAddBreakfast() {
    await this.page.locator('#breakfast').check();
  }

  public async checkAddEarlyCheckIn() {
    await this.page.locator('#early-check-in').check();
  }

  public async checkAddSightSeeing() {
    await this.page.locator('#sightseeing').check();
  }

  public async fillUsername(username: string) {
    await this.page.locator('#username').clear();
    await this.page.locator('#username').fill(username);
  }

  public async selectContactDecline() {
    await this.page.locator('#contact').selectOption('no');
  }

  public async selectContactEmail() {
    await this.page.locator('#contact').selectOption('email');
  }

  public async selectContactTel() {
    await this.page.locator('#contact').selectOption('tel');
  }

  public async fillComment(comment: string) {
    await this.page.locator('#comment').clear();
    await this.page.locator('#comment').fill(comment);
  }

  public async clickSubmitButton() {
    await this.page.locator('#submit-button').click();
  }
}
