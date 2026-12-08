# YAML Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

中国語の YAML 設定作業台（最新リリース v1.3.3）。

**最新リリース:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

YAML Studio は、中国語で YAML 設定を編集する作業台です。すでに公開された 1.3.2 を基にした 1.3.3 は、複数文書のステータスバー、一括照会の書き換え精度、スキーマヒントの一貫性、AI が新しい文書を作るときに古い結果を適用する問題、アサーション内の中国語の型、照会範囲を直します。1.3.2 のフォーム行レイアウトや安全な型変換は元に戻しません。

## スクリーンショット

![YAML Studio の作業領域](src/assets/hero.png)

*YAML Studio の作業領域*

![デスクトップのメインウィンドウ（ブラウザ受入時のキャプチャ）](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*デスクトップのメインウィンドウ（ブラウザ受入時のキャプチャ）*

![フォーム作業領域](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*フォーム作業領域*

![クリーンなデスクトップ開始画面](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*クリーンなデスクトップ開始画面*

## 機能

- フォームによる YAML 編集と設定ファイルのワークスペース。既存のユーザーガイドと受け入れキャプチャに示されています。
- リポジトリ内の関連文書：ユーザーガイド、1.3.3 と 1.3.2 の変更履歴、テスト報告。

## 注意事項

- 1.3.3 は自動試験で検証されています（試験報告を参照）。そのリリース向けの新しい実ブラウザ再確認は行われていません。Windows インストーラーが届く場合、それは実際の Windows マシンで試験されていない、未署名の Linux クロス構築と説明されています。

## インストール

リポジトリのルートから：

```bash
npm install
npm test
npm run dev
```

本番 Web 構築：`npm run build && npm run serve:web` のあと http://127.0.0.1:4173 を開きます

## 関連ドキュメント

- [ユーザーガイド（中国語）](使用说明.md)
- [1.3.3 の変更点](CHANGELOG-1.3.3.md)
- [1.3.2 の変更点](CHANGELOG-1.3.2.md)
- [テスト報告](TEST-REPORT.md)

## 貢献

Issue とプルリクエストを歓迎します。リポジトリに CONTRIBUTING.md、SECURITY.md、または CODE_OF_CONDUCT.md がある場合は、それらに従ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/yaml-studio/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/yaml-studio/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

