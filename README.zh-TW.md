# YAML Studio 中文配置工作檯

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

中文 YAML 配置工作檯（最新發行版 v1.3.3）。

**最新發行版:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

YAML Studio 是中文 YAML 配置工作檯。1.3.3 在 1.3.2 已發布基線上修復多文檔狀態欄、查詢批量改寫精度、Schema 提示一致性、AI 新建生成過期應用、斷言中文類型，以及查詢範圍。不回退 1.3.2 的表單行布局與安全類型轉換。

## 介面截圖

![YAML Studio 工作區](src/assets/hero.png)

*YAML Studio 工作區*

![桌面主介面（瀏覽器驗收截圖）](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*桌面主介面（瀏覽器驗收截圖）*

![表單工作區](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*表單工作區*

![乾淨的桌面起始頁](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*乾淨的桌面起始頁*

## 功能特色

- 以表單方式編輯 YAML，並提供配置工作區（見現有使用說明和驗收截圖）。
- 倉庫中的相關文檔：使用說明、1.3.3 與 1.3.2 變更說明、測試報告。

## 重要說明

- 1.3.3 以自動測試驗證（見測試報告），未做新的真實瀏覽器復驗。Windows 安裝包如已交付，則爲未籤名的 Linux 交叉構建，實機未測。

## 安裝

在倉庫根目錄：

```bash
npm install
npm test
npm run dev
```

生產 Web：`npm run build && npm run serve:web`，然後訪問 http://127.0.0.1:4173

## 相關文件

- [使用說明](使用说明.md)
- [1.3.3 變更說明](CHANGELOG-1.3.3.md)
- [1.3.2 變更說明](CHANGELOG-1.3.2.md)
- [測試報告](TEST-REPORT.md)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/yaml-studio/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

