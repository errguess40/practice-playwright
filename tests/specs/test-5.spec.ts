import { test, expect } from '../fixtures/pages.ts';
import * as userData from '../testdata/userData.json';
import * as planData from '../testdata/planData.json';

test.beforeEach(async ({ page }) => {
  // ホーム画面に遷移する
  await page.goto('/ja/index.html');
  await expect(page).toHaveURL(/index.html/);
});

test.describe('宿泊プラン一覧の確認', () => {
  test('宿泊プラン一覧_未ログイン', async ({ page, homePage, planPage }) => {
    // 宿泊プラン一覧画面に遷移する
    await homePage.navigateToPlans();
    await expect(page).toHaveURL(/plans.html/);
    // 各プランの詳細を確認する
    for (const [planId, expectedPlan] of Object.entries(planData)) {
      if (expectedPlan.type == 'free') {
        // プラン名の検証
        const nameLocator = planPage.getPlanName(expectedPlan.name);
        const actualName = await nameLocator.innerText();
        expect(actualName.trim()).toBe(expectedPlan.name);
        // 価格の検証
        const priceLocator = planPage.getPlanPrice(expectedPlan.name);
        const actualPrice = await priceLocator.innerText();
        expect(actualPrice.trim()).toBe(`大人1名${expectedPlan.price.toLocaleString()}円`);
        // 定員の検証
        const capacityLocator = planPage.getPlanCapacity(expectedPlan.name);
        const actualCapacity = await capacityLocator.innerText();
        expect(actualCapacity.trim()).toBe(expectedPlan.capacity + '名様から');
        // 客室タイプの検証
        const roomTypeLocator = planPage.getPlanRoomType(expectedPlan.name, expectedPlan.roomType);
        const actualRoomType = await roomTypeLocator.innerText();
        expect(actualRoomType.trim()).toBe(expectedPlan.roomType);
      }
    }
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
    for (const [planId, expectedPlan] of Object.entries(planData)) {
      if (expectedPlan.type == 'free' || expectedPlan.type == 'normal' || expectedPlan.type == 'premium') {
        // プラン名の検証
        const nameLocator = planPage.getPlanName(expectedPlan.name);
        const actualName = await nameLocator.innerText();
        expect(actualName.trim()).toBe(expectedPlan.name);
        // 価格の検証
        const priceLocator = planPage.getPlanPrice(expectedPlan.name);
        const actualPrice = await priceLocator.innerText();
        expect(actualPrice.trim()).toBe(`大人1名${expectedPlan.price.toLocaleString()}円`);
        // 定員の検証
        const capacityLocator = planPage.getPlanCapacity(expectedPlan.name);
        const actualCapacity = await capacityLocator.innerText();
        expect(actualCapacity.trim()).toBe(expectedPlan.capacity + '名様から');
        // 客室タイプの検証
        const roomTypeLocator = planPage.getPlanRoomType(expectedPlan.name, expectedPlan.roomType);
        const actualRoomType = await roomTypeLocator.innerText();
        expect(actualRoomType.trim()).toBe(expectedPlan.roomType);
      }
    }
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
    for (const [planId, expectedPlan] of Object.entries(planData)) {
      if (expectedPlan.type == 'free' || expectedPlan.type == 'normal') {
        // プラン名の検証
        const nameLocator = planPage.getPlanName(expectedPlan.name);
        const actualName = await nameLocator.innerText();
        expect(actualName.trim()).toBe(expectedPlan.name);
        // 価格の検証
        const priceLocator = planPage.getPlanPrice(expectedPlan.name);
        const actualPrice = await priceLocator.innerText();
        expect(actualPrice.trim()).toBe(`大人1名${expectedPlan.price.toLocaleString()}円`);
        // 定員の検証
        const capacityLocator = planPage.getPlanCapacity(expectedPlan.name);
        const actualCapacity = await capacityLocator.innerText();
        expect(actualCapacity.trim()).toBe(expectedPlan.capacity + '名様から');
        // 客室タイプの検証
        const roomTypeLocator = planPage.getPlanRoomType(expectedPlan.name, expectedPlan.roomType);
        const actualRoomType = await roomTypeLocator.innerText();
        expect(actualRoomType.trim()).toBe(expectedPlan.roomType);
      }
    }
  });
});
