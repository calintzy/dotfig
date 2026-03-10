# dotfig

> ひとつの設定ですべてを支配 — `dotfig.yml` から ESLint、Prettier、TypeScript、EditorConfig を自動生成

[English](./README.md) | [한국어](./README.ko.md) | [中文](./README.zh.md)

## なぜ dotfig？

新しいプロジェクトを始めるたびに、5〜10個の設定ファイルが必要です：`eslint.config.js`、`.prettierrc`、`tsconfig.json`、`.editorconfig`、`.gitignore`… これらはインデントサイズ、クォート、セミコロンなどの設定を共有していますが、それぞれ異なる形式を使用しています。

**dotfig** は `dotfig.yml` に一度だけ設定を定義すれば、すべての設定ファイルを自動生成します。

```
dotfig.yml  →  eslint.config.js
             →  .prettierrc
             →  tsconfig.json
             →  .editorconfig
             →  .gitignore
```

## インストール

```bash
npm install -g dotfig
```

## クイックスタート

```bash
# 対話式セットアップ — dotfig.yml を作成
dotfig init

# すべての設定ファイルを生成
dotfig sync
```

## dotfig.yml

```yaml
version: 1
preset: typescript          # typescript | react | node

rules:                      # すべてのツールで共有
  indent: 2                 # → prettier, editorconfig, eslint
  semicolons: false         # → prettier, eslint
  quotes: single            # → prettier, eslint
  line-width: 100           # → prettier, editorconfig, eslint

typescript:                 # tsconfig.json オプション
  strict: true
  target: ES2024
  jsx: react-jsx            # react プリセットで自動設定
  paths:
    "@/*": ["./src/*"]

lint:                       # 追加 ESLint ルール
  no-unused-vars: error
  no-console: warn

format:                     # 追加 Prettier オプション
  trailing-comma: all
  bracket-spacing: true

gitignore:                  # 追加 .gitignore パターン
  extra:
    - "*.local"
    - ".env"
```

## 仕組み

`rules` セクションが核心です。一度定義するだけで、すべてのツールに自動マッピングされます：

| dotfig.yml | Prettier | ESLint | EditorConfig |
|------------|----------|--------|--------------|
| `indent: 2` | `tabWidth: 2` | `indent` ルール | `indent_size = 2` |
| `semicolons: false` | `semi: false` | `semi` ルール | — |
| `quotes: single` | `singleQuote: true` | `quotes` ルール | — |
| `line-width: 100` | `printWidth: 100` | `max-len` ルール | `max_line_length = 100` |

## 生成されるファイル

| 入力 | 出力 |
|------|------|
| `rules` + `format` | `.prettierrc` |
| `rules` + `lint` | `eslint.config.js`（flat config） |
| `rules` + `typescript` | `tsconfig.json` |
| `rules` | `.editorconfig` |
| `preset` + `gitignore` | `.gitignore` |

## プリセット

プリセットは適切なデフォルト値を提供します。`dotfig.yml` で明示した値が常に優先されます。

| プリセット | 説明 |
|------------|------|
| `typescript` | 厳格な TypeScript + ESM + Prettier デフォルト設定 |
| `react` | TypeScript + JSX + React ESLint プラグイン |
| `node` | TypeScript + Node.js ターゲット |

## コマンド

### `dotfig init`

対話式ウィザードで `dotfig.yml` を作成します：

- プリセット選択（typescript / react / node）
- インデントサイズ、セミコロン、クォートスタイル、行幅の設定

### `dotfig sync`

`dotfig.yml` を読み取り、現在のディレクトリにすべての設定ファイルを生成します。

```
$ dotfig sync
✓ 生成 .editorconfig
✓ 生成 .gitignore
✓ 生成 .prettierrc
✓ 生成 tsconfig.json
✓ 生成 eslint.config.js

✓ 5個の設定ファイルが生成されました。
```

## ライセンス

MIT
