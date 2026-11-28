import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.ts';
import { LoginPage } from '../pages/LoginPage.ts';
import { MyPage } from '../pages/MyPage.ts';
import { SignupPage } from '../pages/SignupPage.ts';
import * as messageData from '../testdata/messageData.json';

let homePage: HomePage;
let loginPage: LoginPage;
let myPage: MyPage;
let signupPage: SignupPage;

test.beforeEach(async ({ page }) => {
  homePage = await HomePage.initialize(page);
  loginPage = await LoginPage.initialize(page);
  myPage = await MyPage.initialize(page);
  // ホーム画面に遷移する
  await page.goto('/ja/index.html');
  await expect(page).toHaveURL(/index.html/);
  // 会員登録画面に遷移する
  await homePage.navigateToSignup();
  await expect(page).toHaveURL(/signup.html/);
  signupPage = await SignupPage.initialize(page);
});

test.afterEach(async ({ page }) => {
  await page.close();
});

test.describe('会員登録成功', () => {
  test('会員登録成功_全項目入力', async ({ page }) => {
    // 会員登録する
    await signupPage.fillEmail('test@example.com');
    await signupPage.fillPassword('qwert123');
    await signupPage.fillPasswordConfirmation('qwert123');
    await signupPage.fillUsername('山田太郎');
    await signupPage.checkRankPremium();
    await signupPage.fillAddress('東京都千代田区千代田');
    await signupPage.fillTel('01133335555');
    await signupPage.selectGenderMale();
    await signupPage.fillBirthday('1990-10-18');
    await signupPage.checkNotification();
    await signupPage.clickSubmitButton();
    // マイページが表示される
    await expect(page).toHaveURL(/mypage.html/);
    await expect(myPage.email).toContainText('test@example.com');
    await expect(myPage.userName).toContainText('山田太郎');
    await expect(myPage.rank).toContainText('プレミアム会員');
    await expect(myPage.address).toContainText('東京都千代田区千代田');
    await expect(myPage.tel).toContainText('01133335555');
    await expect(myPage.gender).toContainText('男性');
    await expect(myPage.birthday).toContainText('1990年10月18日');
    await expect(myPage.notification).toContainText('受け取る');
  });

  test('会員登録成功_必須項目のみ入力', async ({ page }) => {
    // 会員登録する
    await signupPage.fillEmail('test@example.com');
    await signupPage.fillPassword('qwert123');
    await signupPage.fillPasswordConfirmation('qwert123');
    await signupPage.fillUsername('佐藤花子');
    await signupPage.checkRankNormal();
    await signupPage.fillAddress('');
    await signupPage.fillTel('');
    await signupPage.selectGenderNotAnswered();
    await signupPage.fillBirthday('');
    //await signupPage.checkNotification();
    await signupPage.clickSubmitButton();
    // マイページが表示される
    await expect(page).toHaveURL(/mypage.html/);
    await expect(myPage.email).toContainText('test@example.com');
    await expect(myPage.userName).toContainText('佐藤花子');
    await expect(myPage.rank).toContainText('一般会員');
    await expect(myPage.address).toContainText('未登録');
    await expect(myPage.tel).toContainText('未登録');
    await expect(myPage.gender).toContainText('未登録');
    await expect(myPage.birthday).toContainText('未登録');
    await expect(myPage.notification).toContainText('受け取らない');
  });
});

test.describe('会員登録エラー', () => {
  test('会員登録エラー_必須項目が未入力', async ({ page }) => {
    // 未入力で会員登録する
    await signupPage.clickSubmitButton();
    // エラーメッセージを確認する
    await expect(signupPage.emailMessage).toBeVisible();
    await expect(signupPage.emailMessage).toContainText(messageData.required);
    await expect(signupPage.passwordMessage).toBeVisible();
    await expect(signupPage.passwordMessage).toContainText(messageData.required);
    await expect(signupPage.passwordConfirmationMessage).toBeVisible();
    await expect(signupPage.passwordConfirmationMessage).toContainText(messageData.required);
    await expect(signupPage.usernameMessage).toBeVisible();
    await expect(signupPage.usernameMessage).toContainText(messageData.required);
  });

  test('会員登録エラー_メールアドレスのフォーマットエラー', async ({ page }) => {
    // 会員登録する
    await signupPage.fillEmail('xxxx.example.com');
    await signupPage.clickSubmitButton();
    // エラーメッセージを確認する
    await expect(signupPage.emailMessage).toBeVisible();
    await expect(signupPage.emailMessage).toContainText(messageData.invalidEmail);
  });

  test('会員登録エラー_登録済みメールアドレス', async ({ page }) => {
    // 会員登録する
    await signupPage.fillEmail('jun@example.com');
    await signupPage.clickSubmitButton();
    // エラーメッセージを確認する
    await expect(signupPage.emailMessage).toBeVisible();
    await expect(signupPage.emailMessage).toContainText(messageData.emailAlreadyRegistered);
  });

  test('会員登録エラー_電話番号のフォーマットエラー', async ({ page }) => {
    // 会員登録する
    await signupPage.fillTel('qwertyuiopa');
    await signupPage.clickSubmitButton();
    // エラーメッセージを確認する
    await expect(signupPage.telMessage).toBeVisible();
    await expect(signupPage.telMessage).toContainText(messageData.invalidFormat);
  });

  test('会員登録エラー_パスワードのフォーマットエラー', async ({ page }) => {
    // 会員登録する
    await signupPage.fillPassword('a');
    await signupPage.fillPasswordConfirmation('a');
    await signupPage.clickSubmitButton();
    // エラーメッセージを確認する
    await expect(signupPage.passwordMessage).toBeVisible();
    await expect(signupPage.passwordMessage).toContainText(messageData.passwordTooShort);
    await expect(signupPage.passwordConfirmationMessage).toBeVisible();
    await expect(signupPage.passwordConfirmationMessage).toContainText(messageData.passwordTooShort);
  });

  test('会員登録エラー_パスワードが一致しない', async ({ page }) => {
    // 会員登録する
    await signupPage.fillPassword('qwert123');
    await signupPage.fillPasswordConfirmation('qwert12345');
    await signupPage.clickSubmitButton();
    // エラーメッセージを確認する
    await expect(signupPage.passwordConfirmationMessage).toBeVisible();
    await expect(signupPage.passwordConfirmationMessage).toContainText(messageData.passwordMismatch);
  });
});
