# YAML Studio

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

A Chinese-language YAML configuration workbench (latest release v1.3.3).

**Latest release:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

YAML Studio is a workbench for editing YAML configuration in Chinese. Version 1.3.3, based on the already published 1.3.2 baseline, fixes the multi-document status bar, the accuracy of batch query rewrites, Schema hint consistency, applying stale results when AI creates a new document, Chinese types in assertions, and query scope. It does not revert the 1.3.2 form row layout or safe type conversions.

## Screenshots

![YAML Studio workspace](src/assets/hero.png)

*YAML Studio workspace*

![Desktop main window (browser acceptance capture)](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*Desktop main window (browser acceptance capture)*

![Form workspace](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*Form workspace*

![Clean desktop starter](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*Clean desktop starter*

## Features

- Form-based YAML editing and a workspace for configuration files, as shown in the existing user guide and acceptance captures.
- Related documents in the repository: the user guide, 1.3.3 and 1.3.2 changelogs, and the test report.

## Important notes

- Version 1.3.3 is verified by automated tests (see the test report) and did not receive a new real-browser re-check for that release. If a Windows installer is delivered, it is described as an unsigned Linux cross-build that has not been tested on a real Windows machine.

## Installation

From the repository root:

```bash
npm install
npm test
npm run dev
```

Production web build: `npm run build && npm run serve:web`, then open http://127.0.0.1:4173

## Documentation

- [User guide (Chinese)](使用说明.md)
- [1.3.3 changelog](CHANGELOG-1.3.3.md)
- [1.3.2 changelog](CHANGELOG-1.3.2.md)
- [Test report](TEST-REPORT.md)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/yaml-studio/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

