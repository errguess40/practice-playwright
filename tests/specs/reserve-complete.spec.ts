// reserve-complete.spec.ts
import { test, expect } from '../fixtures/pages.ts';
import { ReservePage } from '../pages/ReservePage.ts';
import { ConfirmPage } from '../pages/ConfirmPage.ts';
import * as userData from '../testdata/userData.json';

test.beforeEach(async ({ homePage }) => {
  // ホーム画面に遷移する
  await homePage.open();
});

test('宿泊予約完了_プレミアムプラン', async ({ page, loginPage, planPage }) => {
  // ログイン画面からログインし、マイページが表示されることを確認する
  await loginPage.loginAs(userData.user3.email, userData.user3.password);
  // 宿泊プラン画面に遷移する
  await loginPage.navigateToPlans();
  await expect(page).toHaveURL(/plans\.html/);
  // 宿泊プランを選択して予約フォームに遷移する
  const plan = await planPage.navigateToReserve('プレミアムプラン');
  const reservePage = await ReservePage.initialize(plan);
  await expect(plan).toHaveURL(/reserve\.html/);
  // 予約内容を登録する（必須入力のみ）
  await reservePage.fillUsername('山田太郎');
  await reservePage.selectContact('no');
  await reservePage.clickSubmitButton();
  // 宿泊予約確認画面に遷移する
  const confirmPage = await ConfirmPage.initialize(plan);
  await expect(plan).toHaveURL(/confirm\.html/);
  // 宿泊予約を確定する
  await confirmPage.clickConfirmButton();
  await confirmPage.clickCloseModalButton();
  await expect(page).toHaveURL(/plans\.html/);
  // ログアウトする
  await planPage.logout();
});
