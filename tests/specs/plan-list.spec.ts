// plan-list.spec.ts
import { test, expect } from '../fixtures/pages.ts';
import type { PlanPage } from '../pages/PlanPage.ts';
import * as userData from '../testdata/userData.json';
import * as planData from '../testdata/planData.json';

test.beforeEach(async ({ homePage }) => {
  // ホーム画面に遷移する
  await homePage.open();
});

// 指定した種別のプランが一覧に正しく表示されていることを確認する
async function verifyPlans(planPage: PlanPage, types: string[]) {
  const expectedPlans = Object.values(planData).filter((plan) => types.includes(plan.type));
  for (const plan of expectedPlans) {
    // プラン名の検証
    await expect(planPage.getPlanName(plan.name)).toHaveText(plan.name);
    // 価格の検証
    await expect(planPage.getPlanPrice(plan.name)).toHaveText(`大人1名${plan.price.toLocaleString()}円`);
    // 定員の検証
    await expect(planPage.getPlanCapacity(plan.name)).toHaveText(`${plan.capacity}名様から`);
    // 客室タイプの検証
    await expect(planPage.getPlanRoomType(plan.name, plan.roomType)).toHaveText(plan.roomType);
  }
}

test.describe('宿泊プラン一覧の確認', () => {
  test('宿泊プラン一覧_未ログイン', async ({ page, homePage, planPage }) => {
    // 宿泊プラン一覧画面に遷移する
    await homePage.navigateToPlans();
    await expect(page).toHaveURL(/plans.html/);
    // 各プランの詳細を確認する
    await verifyPlans(planPage, ['free']);
  });

  test('宿泊プラン一覧_プレミアム会員', async ({ page, homePage, loginPage, planPage }) => {
    // ログイン画面に遷移する
    await homePage.navigateToLogin();
    await expect(page).toHaveURL(/login.html/);
    // ログインID（メールアドレス）、パスワードを入力してログインする
    await loginPage.login(userData.user3.email, userData.user3.password);
    // マイページが表示される
    await expect(page).toHaveURL(/mypage.html/);
    // 宿泊プラン一覧画面に遷移する
    await homePage.navigateToPlans();
    await expect(page).toHaveURL(/plans.html/);
    // 各プランの詳細を確認する
    await verifyPlans(planPage, ['free', 'normal', 'premium']);
  });

  test('宿泊プラン一覧_一般会員', async ({ page, homePage, loginPage, planPage }) => {
    // ログイン画面に遷移する
    await homePage.navigateToLogin();
    await expect(page).toHaveURL(/login.html/);
    // ログインID（メールアドレス）、パスワードを入力してログインする
    await loginPage.login(userData.user2.email, userData.user2.password);
    // マイページが表示される
    await expect(page).toHaveURL(/mypage.html/);
    // 宿泊プラン一覧画面に遷移する
    await homePage.navigateToPlans();
    await expect(page).toHaveURL(/plans.html/);
    // 各プランの詳細を確認する
    await verifyPlans(planPage, ['free', 'normal']);
  });
});
