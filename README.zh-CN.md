# YAML Studio 中文配置工作台

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

中文 YAML 配置工作台（最新发行版 v1.3.3）。

**最新发行版:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

YAML Studio 是中文 YAML 配置工作台。1.3.3 在 1.3.2 已发布基线上修复多文档状态栏、查询批量改写精度、Schema 提示一致性、AI 新建生成过期应用、断言中文类型，以及查询范围。不回退 1.3.2 的表单行布局与安全类型转换。

## 界面截图

![YAML Studio 工作区](src/assets/hero.png)

*YAML Studio 工作区*

![桌面主界面（浏览器验收截图）](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*桌面主界面（浏览器验收截图）*

![表单工作区](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*表单工作区*

![干净的桌面起始页](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*干净的桌面起始页*

## 功能特性

- 以表单方式编辑 YAML，并提供配置工作区（见现有使用说明和验收截图）。
- 仓库中的相关文档：使用说明、1.3.3 与 1.3.2 变更说明、测试报告。

## 重要说明

- 1.3.3 以自动测试验证（见测试报告），未做新的真实浏览器复验。Windows 安装包如已交付，则为未签名的 Linux 交叉构建，实机未测。

## 安装

在仓库根目录：

```bash
npm install
npm test
npm run dev
```

生产 Web：`npm run build && npm run serve:web`，然后访问 http://127.0.0.1:4173

## 相关文档

- [使用说明](使用说明.md)
- [1.3.3 变更说明](CHANGELOG-1.3.3.md)
- [1.3.2 变更说明](CHANGELOG-1.3.2.md)
- [测试报告](TEST-REPORT.md)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/yaml-studio/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

