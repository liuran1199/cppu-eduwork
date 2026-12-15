# JDwork AI · JDwork

[简体中文](README.md) | **English**

**CPPU edition of the DSH educational distribution**, built on [EduWork](https://github.com/ECNU/EduWork) and [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness).

- Product name (UI / window title): **JDwork AI**
- Distribution identity (build / folder name): **JDwork** (`"id": "jdwork"` in `edition/distribution.json`)
- Public baseline: EduWork 0.4.16

## Relationship with EduWork

This repository is one of the school editions of [EduWork](https://github.com/ECNU/EduWork), which is open-sourced by East China Normal University for education. This edition follows the public edition mechanism: the core comes from EduWork and is pinned by `core.lock.json`; school-specific capabilities are added under `edition/` (plugins, skills, config) without copying or modifying core code.

To support our own distribution identity (`JDwork`), a minimal change was made in our fork [liuran1199/EduWork](https://github.com/liuran1199/EduWork) (adding the `jdwork → JDwork` name mapping); `core.lock.json` pins that commit.

**Acknowledgements**: EduWork (East China Normal University) and DeepSeek Harness (DeepSeek). EduWork is licensed under MulanPSL-2.0; see [LICENSE](LICENSE), [LICENSING.md](LICENSING.md) and the bundled `licenses/`.

## What this edition contains

- Brand: JDwork AI (blue `dsh` theme)
- CPPU plugins (`edition/plugins/`): `cppu-policy-search` (policy search tools), `cppu-data-query` (data query)
- CPPU skill: `policy-search`
- School SSO: organization `police-ai` (oidc-llm protocol with campus CAS bridge)
- Public capabilities: chat, Knowledge Studio, artifacts, permission modes, memory, mail assistant, etc.

School connection parameters are not embedded in the source: they are delivered on first launch from a **signed content source** (`edition/desktop-020/publisher-bootstrap.json`, published at [cppu-content](https://github.com/liuran1199/cppu-content)).

## Build

See [docs/BUILD.md](docs/BUILD.md). Trigger `Build CPPU desktop preview` in GitHub Actions with a dev version `X.Y.Z-dev.YYYYMMDD.N`.

## Licence

Original contributions in this repository are licensed under [MulanPSL-2.0](LICENSE); EduWork core and third-party components keep their own licences, see [LICENSING.md](LICENSING.md).
