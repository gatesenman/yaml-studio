# YAML Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Un banco de trabajo de configuración YAML en chino (última versión v1.3.3).

**Última versión:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

YAML Studio es un banco de trabajo para editar configuración YAML en chino. La versión 1.3.3, basada en la línea 1.3.2 ya publicada, corrige la barra de estado de varios documentos, la exactitud de las reescrituras de consulta por lotes, la coherencia de las pistas de esquema, la aplicación de resultados obsoletos cuando la IA crea un documento nuevo, los tipos chinos en las aserciones y el alcance de las consultas. No revierte el diseño de filas de formulario ni las conversiones de tipo seguras de 1.3.2.

## Capturas de pantalla

![Espacio de YAML Studio](src/assets/hero.png)

*Espacio de YAML Studio*

![Ventana principal de escritorio (captura de aceptación en el navegador)](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*Ventana principal de escritorio (captura de aceptación en el navegador)*

![Espacio de formularios](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*Espacio de formularios*

![Inicio de escritorio limpio](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*Inicio de escritorio limpio*

## Funciones

- Edición YAML basada en formularios y un espacio de trabajo para archivos de configuración, como se muestra en la guía de usuario existente y en las capturas de aceptación.
- Documentos relacionados en el repositorio: la guía de usuario, los registros de cambios 1.3.3 y 1.3.2 y el informe de pruebas.

## Notas importantes

- La versión 1.3.3 está verificada por pruebas automatizadas (véase el informe de pruebas) y no recibió una nueva comprobación en un navegador real para esa versión. Si se entrega un instalador de Windows, se describe como una compilación cruzada no firmada hecha en Linux que no se ha probado en una máquina Windows real.

## Instalación

Desde la raíz del repositorio:

```bash
npm install
npm test
npm run dev
```

Compilación web de producción: `npm run build && npm run serve:web`, luego abra http://127.0.0.1:4173

## Documentación

- [Guía de usuario (chino)](使用说明.md)
- [Registro de cambios 1.3.3](CHANGELOG-1.3.3.md)
- [Registro de cambios 1.3.2](CHANGELOG-1.3.2.md)
- [Informe de pruebas](TEST-REPORT.md)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Si el repositorio incluye CONTRIBUTING.md, SECURITY.md o CODE_OF_CONDUCT.md, sígalos.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

