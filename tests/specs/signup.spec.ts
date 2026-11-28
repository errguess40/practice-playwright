// signup.spec.ts
import { test, expect } from '../fixtures/pages.ts';
import { SignupPage } from '../pages/SignupPage.ts';
import * as messageData from '../testdata/messageData.json';
import * as signupData from '../testdata/signupData.json';

let signupPage: SignupPage;

test.beforeEach(async ({ page, homePage }) => {
  // ホーム画面に遷移する
  await homePage.open();
  // 会員登録画面に遷移する
  await homePage.navigateToSignup();
  await expect(page).toHaveURL(/signup\.html/);
  signupPage = await SignupPage.initialize(page);
});

test.describe('会員登録成功', () => {
  test('会員登録成功_全項目入力', async ({ page, myPage }) => {
    // 会員登録する
    await signupPage.fillEmail(signupData.allFields.input.email);
    await signupPage.fillPassword(signupData.allFields.input.password);
    await signupPage.fillPasswordConfirmation(signupData.allFields.input.password);
    await signupPage.fillUsername(signupData.allFields.input.userName);
    await signupPage.checkRankPremium();
    await signupPage.fillAddress(signupData.allFields.input.address);
    await signupPage.fillTel(signupData.allFields.input.tel);
    await signupPage.selectGender('male');
    await signupPage.fillBirthday(signupData.allFields.input.birthday);
    await signupPage.checkNotification();
    await signupPage.clickSubmitButton();
    // マイページが表示される
    await expect(page).toHaveURL(/mypage\.html/);
    await expect(myPage.email).toContainText(signupData.allFields.expected.email);
    await expect(myPage.userName).toContainText(signupData.allFields.expected.userName);
    await expect(myPage.rank).toContainText(signupData.allFields.expected.rank);
    await expect(myPage.address).toContainText(signupData.allFields.expected.address);
    await expect(myPage.tel).toContainText(signupData.allFields.expected.tel);
    await expect(myPage.gender).toContainText(signupData.allFields.expected.gender);
    await expect(myPage.birthday).toContainText(signupData.allFields.expected.birthday);
    await expect(myPage.notification).toContainText(signupData.allFields.expected.notification);
  });

  test('会員登録成功_必須項目のみ入力', async ({ page, myPage }) => {
    // 会員登録する
    await signupPage.fillEmail(signupData.requiredOnly.input.email);
    await signupPage.fillPassword(signupData.requiredOnly.input.password);
    await signupPage.fillPasswordConfirmation(signupData.requiredOnly.input.password);
    await signupPage.fillUsername(signupData.requiredOnly.input.userName);
    await signupPage.checkRankNormal();
    await signupPage.fillAddress(signupData.requiredOnly.input.address);
    await signupPage.fillTel(signupData.requiredOnly.input.tel);
    await signupPage.selectGender('notAnswered');
    await signupPage.fillBirthday(signupData.requiredOnly.input.birthday);
    // お知らせを受け取る はチェックしない（必須項目ではないため）
    await signupPage.clickSubmitButton();
    // マイページが表示される
    await expect(page).toHaveURL(/mypage\.html/);
    await expect(myPage.email).toContainText(signupData.requiredOnly.expected.email);
    await expect(myPage.userName).toContainText(signupData.requiredOnly.expected.userName);
    await expect(myPage.rank).toContainText(signupData.requiredOnly.expected.rank);
    await expect(myPage.address).toContainText(signupData.requiredOnly.expected.address);
    await expect(myPage.tel).toContainText(signupData.requiredOnly.expected.tel);
    await expect(myPage.gender).toContainText(signupData.requiredOnly.expected.gender);
    await expect(myPage.birthday).toContainText(signupData.requiredOnly.expected.birthday);
    await expect(myPage.notification).toContainText(signupData.requiredOnly.expected.notification);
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
