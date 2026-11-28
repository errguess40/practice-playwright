// fixtures/pages.ts
import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage.ts';
import { LoginPage } from '../pages/LoginPage.ts';
import { MyPage } from '../pages/MyPage.ts';
import { PlanPage } from '../pages/PlanPage.ts';

type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  myPage: MyPage;
  planPage: PlanPage;
};

// 共通のページオブジェクトをフィクスチャとして提供する
export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    await use(await HomePage.initialize(page));
  },
  loginPage: async ({ page }, use) => {
    await use(await LoginPage.initialize(page));
  },
  myPage: async ({ page }, use) => {
    await use(await MyPage.initialize(page));
  },
  planPage: async ({ page }, use) => {
    await use(await PlanPage.initialize(page));
  },
});

export { expect } from '@playwright/test';
