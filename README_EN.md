# JDwork — CPPU AI Workbench

[简体中文](README.md) | **English**

**CPPU (CPPU) edition of the DSH educational distribution**, built on [EduWork](https://github.com/ECNU/EduWork) and [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness).

- Product name (UI / window title): **JDwork AI 工作台** (`product.name`; since 0.1.0-dev.20261216.6)
- Distribution identity (build / folder name): **JDwork** (`"id": "jdwork"` in `edition/distribution.json`)
- Colour theme: **navy `cppu-navy`** (default; blue `dsh` / red `ecnu-liwa` remain selectable in Settings → Personalisation)
- Public baseline: EduWork 0.4.16

## Relationship with EduWork

This repository is one of the school editions of [EduWork](https://github.com/ECNU/EduWork), which is open-sourced by East China Normal University for education. This edition follows the public edition mechanism: the core comes from EduWork and is pinned by `core.lock.json`; school-specific capabilities are added under `edition/` (plugins, skills, config).

For our own distribution identity (`JDwork`) and branding we made a small set of changes in our fork [liuran1199/EduWork](https://github.com/liuran1199/EduWork): the `jdwork → JDwork` name mapping, the navy theme `cppu-navy`, a time-of-day hero greeting with the CAS name, a CI offline acceptance switch, and a development delta-update switch; `core.lock.json` pins that fork commit.

**Acknowledgements**: EduWork (East China Normal University) and DeepSeek Harness (DeepSeek). EduWork is licensed under MulanPSL-2.0; see [LICENSE](LICENSE), [LICENSING.md](LICENSING.md) and the bundled `licenses/`.

## What this edition contains

- Brand: JDwork AI 工作台; navy theme `cppu-navy` (`#1c3f70` primary on a warm ivory/grey base, plus dark mode); school emblem (`product.logoFile` = `examples/logo.png`)
- CPPU plugins (`edition/plugins/`): `cppu-policy-search` (policy search tools), `cppu-data-query` (data query)
- CPPU skill: `policy-search`
- School SSO: organization `cppu-ai` (oidc-llm protocol with campus CAS bridge)
- Public capabilities: chat, calendar, Knowledge Studio, artifacts, permission modes, memory, mail assistant, etc.

## Service endpoints (campus domain)

| Purpose | URL |
| --- | --- |
| Data gateway | `https://jdwork.cppu.edu.cn` |
| Policy search | `https://jdwork.cppu.edu.cn/policy` |
| Signed content source | `https://jdwork.cppu.edu.cn/content` (currently rev7) |
| Software update source | `https://jdwork.cppu.edu.cn/updates/development/latest-windows-amd64.json` (static HTTPS, with `deltas`) |
| School emblem | `https://jdwork.cppu.edu.cn/brand/logo.png` |

School connection parameters are not embedded in the source: they are delivered on first launch from the **signed content source** (`edition/desktop-020/publisher-bootstrap.json`). The early [cppu-content](https://github.com/liuran1199/cppu-content) repository (rev2) is kept for archive only.

## Build and updates

- Build: see [docs/BUILD.md](docs/BUILD.md). Trigger `Build CPPU desktop preview` in GitHub Actions with a dev version `X.Y.Z-dev.YYYYMMDD.N`; providing `delta_from` + `delta_run_id` produces a delta package.
- Updates: the client's “Settings → About → Check for updates” checks both software and configuration-content updates. Configuration changes ship via the content source (no rebuild); client-code changes require a rebuild and an update-feed release.

## Install and use

Windows preview is distributed as a portable ZIP: extract to a **short path**, run `EduWork-Electron.exe` (window title “JDwork AI 工作台”). On first launch the app downloads the institution configuration from the signed content source; sign in with “统一认证登录”.

## Licence

Original contributions in this repository are licensed under [MulanPSL-2.0](LICENSE); EduWork core and third-party components keep their own licences, see [LICENSING.md](LICENSING.md).
