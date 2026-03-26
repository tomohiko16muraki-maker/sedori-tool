# せどりオールインワン - GitHub Pages デプロイ手順

## 📱 完成イメージ
iPhoneのホーム画面からアプリのようにアクセスできるせどりツール

---

## 🚀 デプロイ手順（15分で完了）

### Step 1: GitHubアカウントを作成
1. https://github.com にアクセス
2. 「Sign up」をタップ
3. メールアドレス、パスワード、ユーザー名を入力
4. 無料プランでOK

### Step 2: 新しいリポジトリを作成
1. GitHubにログイン
2. 右上の「+」→「New repository」をタップ
3. 以下の設定にする：
   - Repository name: `sedori-tool`
   - Public を選択（GitHub Pagesに必要）
   - 「Add a README file」にチェックを入れる
4. 「Create repository」をタップ

### Step 3: ファイルをアップロード
1. 作成したリポジトリのページで「Add file」→「Upload files」をタップ
2. 以下の4つのファイルをドラッグ＆ドロップ：
   - `index.html`
   - `app.jsx`
   - `manifest.json`
   - `icon-192.png`
   - `icon-512.png`
3. 「Commit changes」をタップ

### Step 4: GitHub Pagesを有効化
1. リポジトリの「Settings」タブをタップ
2. 左メニューの「Pages」をタップ
3. 「Source」で「Deploy from a branch」を選択
4. 「Branch」で「main」を選択し、フォルダは「/ (root)」のまま
5. 「Save」をタップ
6. 数分待つと、上部に公開URLが表示される：
   `https://あなたのユーザー名.github.io/sedori-tool/`

### Step 5: iPhoneのホーム画面に追加
1. iPhoneのSafariで上記URLにアクセス
2. 画面下の共有ボタン（□に↑のアイコン）をタップ
3. 「ホーム画面に追加」をタップ
4. 名前を「せどり」などに変更して「追加」

---

## ✅ 完了！
ホーム画面にアプリアイコンが追加され、タップするだけでフルスクリーンでツールが起動します。

## 📋 ファイル構成
```
sedori-tool/
├── index.html      ← メインページ
├── app.jsx         ← アプリのコード
├── manifest.json   ← PWA設定（ホーム画面用）
├── icon-192.png    ← アプリアイコン（小）
└── icon-512.png    ← アプリアイコン（大）
```

## ⚠️ 注意点
- データ（在庫管理など）はブラウザのlocalStorageに保存されます
- Safariのデータを削除するとリセットされます
- AIリサーチ機能はClaude APIが必要なため、GitHub Pages版では使えません
  → 代わりにClaudeのチャットで直接商品名を聞いてください
