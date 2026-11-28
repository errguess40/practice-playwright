# practice-playwright

Playwright によるテスト自動化の練習用リポジトリ。
テスト対象は [HOTEL PLANISPHERE](https://hotel-example-site.takeyaqa.dev)（テスト自動化練習用サイト）。

## 必要環境

- Node.js
- npm

## セットアップ

```bash
npm install
npx playwright install chromium
```

## テスト実行

```bash
# テストを実行（chromium）
npx playwright test --project=chromium

# HTML レポートを表示
npx playwright show-report
```

## ディレクトリ構成

```text
tests/
├── fixtures/
│   └── pages.ts        # ページオブジェクトを提供するカスタムフィクスチャ
├── pages/              # ページオブジェクト（BasePage を継承）
│   ├── BasePage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── MyPage.ts
│   ├── PlanPage.ts
│   ├── ReservePage.ts
│   ├── ConfirmPage.ts
│   └── SignupPage.ts
├── specs/              # テストシナリオ
│   ├── login.spec.ts
│   ├── signup.spec.ts
│   ├── plan-list.spec.ts
│   ├── reserve-complete.spec.ts
│   └── reserve-error.spec.ts
└── testdata/           # テストデータ（JSON）
    ├── userData.json
    ├── signupData.json
    ├── planData.json
    └── messageData.json
```

## テスト内容

| spec | 内容 |
| --- | --- |
| login.spec.ts | ログイン認証の成功・失敗 |
| signup.spec.ts | 会員登録の成功・入力エラー |
| plan-list.spec.ts | 宿泊プラン一覧の表示（未ログイン・会員種別ごと） |
| reserve-complete.spec.ts | 宿泊予約の完了 |
| reserve-error.spec.ts | 宿泊予約フォームの入力エラー |

## 設計方針

- **ページオブジェクトモデル**：画面ごとの操作・ロケーターを `tests/pages/` に集約
- **カスタムフィクスチャ**：共通のページオブジェクトを `tests/fixtures/pages.ts` からテストに注入
- **テストデータの外部化**：入力値・期待値を `tests/testdata/` の JSON で管理
