# YAML Studio

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Un banc de travail de configuration YAML en chinois (dernière version v1.3.3).

**Dernière version:** [v1.3.3](https://github.com/gatesenman/yaml-studio/releases/tag/v1.3.3)

YAML Studio est un plan de travail pour éditer des configurations YAML en chinois. La version 1.3.3, basée sur la base 1.3.2 déjà publiée, corrige la barre d'état multi-documents, l'exactitude des réécritures de requêtes par lots, la cohérence des indications de schéma, l'application de résultats périmés lorsque l'IA crée un nouveau document, les types chinois dans les assertions et la portée des requêtes. Elle ne rétablit pas la disposition des lignes de formulaire ni les conversions de type sûres de 1.3.2.

## Captures d'écran

![Espace de travail YAML Studio](src/assets/hero.png)

*Espace de travail YAML Studio*

![Fenêtre principale (capture d'acceptation navigateur)](verification/browser-acceptance-1.3.2/00-desktop-fixture-main.png)

*Fenêtre principale (capture d'acceptation navigateur)*

![Espace de formulaire](verification/browser-acceptance-1.3.2/04-900px-form-workspace.png)

*Espace de formulaire*

![Écran d'accueil bureau épuré](verification/browser-acceptance-1.3.2/09-clean-desktop-starter.png)

*Écran d'accueil bureau épuré*

## Fonctionnalités

- Édition YAML par formulaires et un espace de travail pour les fichiers de configuration, comme le montrent le guide utilisateur existant et les captures d'acceptation.
- Documents connexes dans le dépôt : le guide utilisateur, les journaux des changements 1.3.3 et 1.3.2 et le rapport de tests.

## Notes importantes

- La version 1.3.3 est vérifiée par des tests automatisés (voir le rapport de tests) et n'a pas reçu de nouvelle contre-vérification dans un vrai navigateur pour cette version. Si un installeur Windows est fourni, il est décrit comme une construction croisée non signée réalisée sous Linux, non testée sur une vraie machine Windows.

## Installation

Depuis la racine du dépôt :

```bash
npm install
npm test
npm run dev
```

Construction Web de production : `npm run build && npm run serve:web`, puis ouvrez http://127.0.0.1:4173

## Documentation

- [Guide utilisateur (chinois)](使用说明.md)
- [Journal 1.3.3](CHANGELOG-1.3.3.md)
- [Journal 1.3.2](CHANGELOG-1.3.2.md)
- [Rapport de tests](TEST-REPORT.md)

## Contribution

Les issues et les pull requests sont les bienvenues. Si le dépôt contient CONTRIBUTING.md, SECURITY.md ou CODE_OF_CONDUCT.md, merci de les suivre.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.
