# YAML Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Eine chinesischsprachige YAML-Konfigurationswerkbank (neueste Version v1.3.3).

**Aktuelle Version:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

YAML Studio ist eine Werkbank zum Bearbeiten von YAML-Konfiguration auf Chinesisch. Version 1.3.3, auf der bereits veröffentlichten Basis 1.3.2, behebt die Statusleiste für mehrere Dokumente, die Genauigkeit von Stapelabfrage-Umschreibungen, die Konsistenz von Schemahinweisen, das Anwenden veralteter Ergebnisse, wenn die KI ein neues Dokument erzeugt, chinesische Typen in Zusicherungen und den Abfrageumfang. Sie setzt das Formularzeilenlayout und die sicheren Typumwandlungen von 1.3.2 nicht zurück.

## Screenshots

![YAML-Studio-Arbeitsbereich](src/assets/hero.png)

*YAML-Studio-Arbeitsbereich*

![Desktop-Hauptfenster (Browser-Abnahmeaufnahme)](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*Desktop-Hauptfenster (Browser-Abnahmeaufnahme)*

![Formular-Arbeitsbereich](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*Formular-Arbeitsbereich*

![Sauberer Desktop-Start](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*Sauberer Desktop-Start*

## Funktionen

- Formularbasierte YAML-Bearbeitung und ein Arbeitsbereich für Konfigurationsdateien, wie im vorhandenen Benutzerleitfaden und in den Abnahmeaufnahmen gezeigt.
- Zugehörige Dokumente im Repository: der Benutzerleitfaden, die Änderungsprotokolle 1.3.3 und 1.3.2 und der Testbericht.

## Wichtige Hinweise

- Version 1.3.3 ist durch automatisierte Tests geprüft (siehe den Testbericht) und erhielt für diese Version keine erneute Prüfung in einem echten Browser. Wird ein Windows-Installer geliefert, wird er als unsignierte Linux-Kreuz-Erstellung beschrieben, die nicht auf einem echten Windows-Rechner getestet wurde.

## Installation

Vom Wurzelverzeichnis des Repositories:

```bash
npm install
npm test
npm run dev
```

Web-Produktionserstellung: `npm run build && npm run serve:web`, dann http://127.0.0.1:4173 öffnen

## Dokumentation

- [Benutzerhandbuch (Chinesisch)](使用说明.md)
- [1.3.3-Änderungen](CHANGELOG-1.3.3.md)
- [1.3.2-Änderungen](CHANGELOG-1.3.2.md)
- [Testbericht](TEST-REPORT.md)

## Mitwirken

Issues und Pull Requests sind willkommen. Wenn das Repository CONTRIBUTING.md, SECURITY.md oder CODE_OF_CONDUCT.md enthält, folgen Sie bitte diesen Dateien.

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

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

