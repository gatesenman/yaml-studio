# YAML Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Uma bancada de configuração YAML em chinês (versão mais recente v1.3.3).

**Última versão:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

O YAML Studio é uma bancada para editar configuração YAML em chinês. A versão 1.3.3, baseada na linha 1.3.2 já publicada, corrige a barra de estado de vários documentos, a exatidão das reescritas de consulta em lote, a coerência das dicas de esquema, a aplicação de resultados desatualizados quando a IA cria um documento novo, os tipos chineses nas asserções e o âmbito das consultas. Não reverte o esquema das linhas de formulário nem as conversões de tipo seguras da 1.3.2.

## Capturas de ecrã

![Área de trabalho do YAML Studio](src/assets/hero.png)

*Área de trabalho do YAML Studio*

![Janela principal (captura de aceitação no navegador)](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*Janela principal (captura de aceitação no navegador)*

![Área de formulários](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*Área de formulários*

![Início de ambiente de trabalho limpo](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*Início de ambiente de trabalho limpo*

## Funcionalidades

- Edição YAML baseada em formulários e um espaço de trabalho para ficheiros de configuração, como mostrado no guia do utilizador existente e nas capturas de aceitação.
- Documentos relacionados no repositório: o guia do utilizador, os registos de alterações 1.3.3 e 1.3.2 e o relatório de testes.

## Notas importantes

- A versão 1.3.3 está verificada por testes automatizados (ver o relatório de testes) e não recebeu uma nova verificação num navegador real para essa versão. Se for entregue um instalador Windows, é descrito como uma compilação cruzada não assinada feita no Linux que não foi testada numa máquina Windows real.

## Instalação

A partir da raiz do repositório:

```bash
npm install
npm test
npm run dev
```

Compilação Web de produção: `npm run build && npm run serve:web`, depois abra http://127.0.0.1:4173

## Documentação

- [Guia do utilizador (chinês)](使用说明.md)
- [Registo 1.3.3](CHANGELOG-1.3.3.md)
- [Registo 1.3.2](CHANGELOG-1.3.2.md)
- [Relatório de testes](TEST-REPORT.md)

## Contribuir

Issues e pull requests são bem-vindos. Se o repositório incluir CONTRIBUTING.md, SECURITY.md ou CODE_OF_CONDUCT.md, siga esses documentos.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.
