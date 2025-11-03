# meta-checker

WebページのメタタグとOGP情報を取得するREST APIサーバー

## 機能

- WebページのメタタグとOGP情報を取得
- Basic認証対応

## インストール

```bash
npm install
```

## 使用方法

### 開発サーバーの起動

```bash
npm run dev
```

サーバーは `http://localhost:3000` で起動します。

### ビルドと本番環境での起動

```bash
npm run build
npm start
```

## APIエンドポイント

### POST /check

WebページのメタタグとOGP情報を取得します。

**リクエスト例（通常のサイト）:**

```bash
curl -X POST http://localhost:3000/check \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

**リクエスト例（Basic認証が必要なサイト）:**

```bash
curl -X POST http://localhost:3000/check \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://protected-site.com",
    "auth": {
      "user": "username",
      "pass": "password"
    }
  }'
```

**レスポンス例:**

```json
{
  "url": "https://example.com",
  "title": "Example Domain",
  "description": "Example website description",
  "ogTitle": "Example Domain",
  "ogDescription": "Example OG description",
  "ogImage": "https://example.com/image.jpg",
  "twitterCard": "summary_large_image",
  "allMeta": {
    "description": "Example website description",
    "og:title": "Example Domain",
    "og:description": "Example OG description",
    "og:image": "https://example.com/image.jpg",
    "twitter:card": "summary_large_image"
  }
}
```

## 技術スタック

- **Node.js** - ランタイム環境
- **TypeScript** - 型安全な開発
- **Express** - Webフレームワーク
- **Axios** - HTTPクライアント
- **Cheerio** - HTMLパーサー

## 開発

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# TypeScriptのビルド
npm run build
```