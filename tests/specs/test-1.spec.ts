// test-1.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.ts';
import { LoginPage } from '../pages/LoginPage.ts';
import { MyPage } from '../pages/MyPage.ts';
import * as userData from '../testdata/userData.json';
import * as messageData from '../testdata/messageData.json';

let homePage: HomePage;
let loginPage: LoginPage;
let myPage: MyPage;

test.beforeEach(async ({ page }) => {
  homePage = await HomePage.initialize(page);
  loginPage = await LoginPage.initialize(page);
  myPage = await MyPage.initialize(page);
  // ホーム画面に遷移する
  await page.goto('/ja/index.html');
  await expect(page).toHaveURL(/index.html/);
  // ログイン画面に遷移する
  await homePage.navigateToLogin();
  await expect(page).toHaveURL(/login.html/);
});

test.afterEach(async ({ page }) => {
  await page.close();
});

// 登録済みユーザ（テスト名の番号順）
const registeredUsers = [userData.user1, userData.user2, userData.user3, userData.user4];

test.describe('ログイン認証成功', () => {
  for (const [index, user] of registeredUsers.entries()) {
    test(`ログイン認証成功_登録済みユーザ${index + 1}`, async ({ page }) => {
      // ログインID（メールアドレス）、パスワードを入力してログインする
      await loginPage.login(user.email, user.password);
      // マイページが表示される
      await expect(page).toHaveURL(/mypage.html/);
      await expect(myPage.email).toContainText(user.email);
      await expect(myPage.userName).toContainText(user.userName);
      await expect(myPage.rank).toContainText(user.rank);
      await expect(myPage.address).toContainText(user.address);
      await expect(myPage.tel).toContainText(user.tel);
      await expect(myPage.gender).toContainText(user.gender);
      await expect(myPage.birthday).toContainText(user.birthday);
      await expect(myPage.notification).toContainText(user.notification);
    });
  }
});

test.describe('ログイン認証失敗', () => {
  test('ログイン認証失敗_誤った認証情報', async ({ page }) => {
    // 誤った認証情報でログインボタンをクリックする
    await loginPage.login(userData.invalidUser.email, userData.invalidUser.password);
    // エラーメッセージを確認する
    await expect(loginPage.emailMessage).toBeVisible();
    await expect(loginPage.emailMessage).toContainText(messageData.invalidCredentials);
    await expect(loginPage.passwordMessage).toBeVisible();
    await expect(loginPage.passwordMessage).toContainText(messageData.invalidCredentials);
  });

  test('ログイン認証失敗_メールアドレスのフォーマットエラー', async ({ page }) => {
    // フォーマットが不正なメールアドレスでログインボタンをクリックする
    await loginPage.login(userData.invalidEmailFormatUser.email, userData.invalidEmailFormatUser.password);
    // エラーメッセージを確認する
    await expect(loginPage.emailMessage).toBeVisible();
    await expect(loginPage.emailMessage).toContainText(messageData.invalidEmail);
  });

  test('ログイン認証失敗_認証情報が未入力', async ({ page }) => {
    // 認証情報を未入力でログインボタンをクリックする
    await loginPage.login('', '');
    // エラーメッセージを確認する
    await expect(loginPage.emailMessage).toBeVisible();
    await expect(loginPage.emailMessage).toContainText(messageData.required);
    await expect(loginPage.passwordMessage).toBeVisible();
    await expect(loginPage.passwordMessage).toContainText(messageData.required);
  });
});
