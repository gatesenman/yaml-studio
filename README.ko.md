# YAML Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

중국어 YAML 구성 작업대(최신 릴리스 v1.3.3).

**최신 릴리스:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

YAML Studio는 중국어로 YAML 구성을 편집하는 작업대입니다. 이미 공개된 1.3.2 기준의 1.3.3은 다중 문서 상태 표시줄, 일괄 질의 재작성의 정확성, 스키마 힌트 일관성, AI가 새 문서를 만들 때 오래된 결과를 적용하는 문제, 어서션의 중국어 형식, 질의 범위를 고칩니다. 1.3.2의 양식 행 레이아웃이나 안전한 형식 변환은 되돌리지 않습니다.

## 스크린샷

![YAML Studio 작업 공간](src/assets/hero.png)

*YAML Studio 작업 공간*

![데스크톱 기본 창(브라우저 인수 캡처)](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*데스크톱 기본 창(브라우저 인수 캡처)*

![양식 작업 공간](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*양식 작업 공간*

![깨끗한 데스크톱 시작 화면](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*깨끗한 데스크톱 시작 화면*

## 기능

- 양식 기반 YAML 편집과 구성 파일 작업 공간. 기존 사용자 안내와 수락 캡처에 나와 있습니다.
- 저장소의 관련 문서: 사용자 안내, 1.3.3과 1.3.2 변경 기록, 테스트 보고서.

## 중요 안내

- 1.3.3은 자동 테스트로 검증되었습니다(테스트 보고서를 보세요). 해당 릴리스를 위한 새로운 실제 브라우저 재확인은 받지 않았습니다. Windows 설치 프로그램이 제공되는 경우, 실제 Windows 머신에서 테스트되지 않은 서명되지 않은 Linux 교차 빌드로 설명됩니다.

## 설치

저장소 루트에서:

```bash
npm install
npm test
npm run dev
```

운영 웹 빌드: `npm run build && npm run serve:web` 후 http://127.0.0.1:4173 을 엽니다

## 관련 문서

- [사용 설명서(중국어)](使用说明.md)
- [1.3.3 변경 기록](CHANGELOG-1.3.3.md)
- [1.3.2 변경 기록](CHANGELOG-1.3.2.md)
- [테스트 보고서](TEST-REPORT.md)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 저장소에 CONTRIBUTING.md, SECURITY.md 또는 CODE_OF_CONDUCT.md가 있으면 해당 문서를 따라 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

