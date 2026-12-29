# JDwork — CPPU AI Workbench

[简体中文](README.md) | **English**

**CPPU edition of the DSH educational distribution** — a campus AI workbench developed by the University, built on the open-source [EduWork](https://github.com/ECNU/EduWork) educational distribution and [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness). It signs in with the university's unified identity authentication and calls models through the campus gateway.

> **Currently in Beta**: open only to teachers and students whose test application has been approved and who are on the test list; 100 points per person per day.
> The test build uses the **official DeepSeek models** (deepseek-flash, deepseek-v4-pro) and is **for functional testing only**. Keep your data safe: do not upload classified information, sensitive files, or other people's personal information, and do not enter passwords or other credentials.

## Try it

| Entry | URL |
| --- | --- |
| Portal home | <https://ai.cppu.edu.cn/> |
| Download test build · Apply for testing | <https://ai.cppu.edu.cn/download> |
| User guide | <https://ai.cppu.edu.cn/guide> |
| FAQ | <https://ai.cppu.edu.cn/faq> |
| Points & usage | <https://ai.cppu.edu.cn/quota> |
| Campus data (coming soon) | <https://ai.cppu.edu.cn/data> |
| Research tools & agent platform | <https://ai.cppu.edu.cn/tools> |

**Apply for testing**: fill in your name, unit (school/department) and university email on the download page. Once approved, sign in with the university's unified identity authentication (the email prefix is your staff/student ID).

## What this edition contains

- **Brand**: JDwork-警大AI工作台; five theme palettes: navy `cppu-navy` (default, `#1c3f70` on a brightened moon-white base), pine `cppu-pine`, osmanthus gold `cppu-osmanthus`, wisteria `cppu-wisteria`, maple `cppu-maple`, plus dark mode; school emblem
- **University SSO**: organization `cppu-ai` (oidc-llm protocol + campus CAS bridge)
- **CPPU plugins** (`edition/plugins/`):
  - Knowledge-center search — official policies, notices and campus news (`cppu_knowledge_search` / `cppu_knowledge_read`; legacy plugin id `cppu-policy-search` retained for existing config)
  - `cppu-data-query` — data query (`cppu_data_query`, `cppu_my_quota` daily points / usage display)
  - `cppu-default-calendar` — default academic-calendar feed: auto-subscribes the 2026-2027 calendar on first launch
  - `cppu-desktop-pet` — desktop pets: four CPPU concept characters (小盾 default / 小鸮 / 小星火 / 小警熊) plus the restored original 大肥鱼 (`dafeiyu`); off by default
- **CPPU skill** (`edition/skills/`): `cppu-knowledge-search`
- **Academic calendar**: 2026-2027 calendar JSON published at <https://ai.cppu.edu.cn/calendar/> (`academic-calendar` schemaVersion 2); subscribe via Calendar → Calendar sources → Select academic calendar (auto-subscribed by default from .12)
- **Public capabilities**: chat, file reading, skills & plugins, knowledge base, scheduled tasks, calendar, Knowledge Studio, artifacts, permission modes, local memory, mail assistant, etc.
- **Daily quota**: 100 points per person per day, reset at 00:00; see Settings → General or the account menu for today's usage

> See [docs/STATUS.md](docs/STATUS.md) for the current status of data query (demo data in testing) and real data integration.

## Relationship with EduWork

This repository is one of the school editions of [EduWork](https://github.com/ECNU/EduWork), open-sourced by East China Normal University. It follows the public edition mechanism: the core is pinned by `core.lock.json`, and school-specific capabilities are added under `edition/` (plugins, skills, config). To support our own distribution identity (`JDwork`) and branding we made a small set of changes in our fork [liuran1199/EduWork](https://github.com/liuran1199/EduWork): the `jdwork → JDwork` name mapping, five theme palettes `cppu-navy` / `cppu-pine` / `cppu-osmanthus` / `cppu-wisteria` / `cppu-maple`, a CI offline acceptance switch, and a development delta-update switch.

**Acknowledgements**: EduWork (East China Normal University) and DeepSeek Harness (DeepSeek). EduWork is licensed under MulanPSL-2.0; see [LICENSE](LICENSE), [LICENSING.md](LICENSING.md) and the bundled `licenses/`.

## Service endpoints (campus)

| Purpose | URL |
| --- | --- |
| Portal (main entry) | `https://ai.cppu.edu.cn` (`https://jdwork.cppu.edu.cn` serves the same site) |
| Data gateway | `https://jdwork.cppu.edu.cn` |
| Download · test application | `https://ai.cppu.edu.cn/download` |
| Academic calendar JSON | `https://ai.cppu.edu.cn/calendar/` (`index.json` plus one file per academic year) |
| Knowledge center | `https://jdwork.cppu.edu.cn/knowledge/` |
| Signed content source | `https://jdwork.cppu.edu.cn/content` (currently rev10) |
| Software update source | `https://jdwork.cppu.edu.cn/updates/development/latest-windows-amd64.json` |
| School emblem | `https://jdwork.cppu.edu.cn/brand/logo.png` |

School connection parameters (organization endpoint, Client ID, model catalogue) are not embedded in the source: they are delivered on first launch from the **signed content source** (`edition/desktop-020/publisher-bootstrap.json`).

## Repository layout

| Path | Description |
| --- | --- |
| `edition/distribution.json` | Distribution manifest: brand, plugins, skills, resources |
| `edition/plugins/tool-cppu-knowledge-search/` | Knowledge-center search/read plugin (policies, notices, campus news) |
| `edition/plugins/tool-cppu-data-query/` | Data query + points/usage display plugin |
| `edition/plugins/calendar-cppu-default/` | Default academic-calendar plugin (auto-subscribe on first launch) |
| `edition/plugins/desktop-pet-cppu/` | Desktop-pet plugin (CPPU edition, four concept skins plus the original Dafeiyu) |
| `edition/skills/cppu-knowledge-search/` | Knowledge-center search/citation skill |
| `edition/desktop/eduwork.jsonc` | Default config (empty organization list; pulled from the signed source on first launch) |
| `edition/desktop-examples/` | Config examples + school emblem `logo.png` |
| `core.lock.json` | Pinned public core commit (our fork) |
| `.github/workflows/development-windows.yml` | Windows build workflow (`Build CPPU desktop preview`) |
| `docs/USER_GUIDE.md` | User guide |
| `docs/BUILD.md` | Build and release |
| `docs/STATUS.md` | Current status, known limitations and roadmap |

> Note: `edition/` still contains other plugins, skills and repo-level docs inherited from EduWork-ECNU that are **not** listed in `distribution.json` and are not assembled; only the CPPU plugins and skills listed above are active in this edition.

## Build and updates

- Build: see [docs/BUILD.md](docs/BUILD.md). Run `Build CPPU desktop preview` in GitHub Actions with a `X.Y.Z-dev.YYYYMMDD.N` version; providing `delta_from` + `delta_run_id` produces a delta package.
- Updates: the Windows client checks both software and configuration-content updates from “Settings → About → Check for updates”. Configuration changes ship via the content source (no rebuild); client-code changes require a rebuild and an update-feed release.
- **UOS edition (since `0.1.0-dev.20261229.4`)**: software remains **manual-download only**. After startup the app checks the official `latest-uos.json` with a short delay, and “Settings → About → Check for updates” can also check manually. A newer UOS test build only produces a version/date notice that opens the official download page; it **never downloads, installs, restarts or requests elevation**. Install a newer `.deb` from the official page as instructed there. Ubuntu is not a publicly supported platform in this release.

## Contributing and feedback

- Issues and Pull Requests are welcome: feature ideas, bug fixes, documentation, new plugins and skills. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.
- When reporting a problem, include: staff/student ID, OS, what you did, a screenshot; do **not** post passwords, tokens, keys or real personal data in issues or PRs.
- Contact: <itservice@cppu.edu.cn>
- Features may change during the test period and test data may be reset; refer to the portal announcements and page notes.

## Licence

Original contributions in this repository are licensed under [MulanPSL-2.0](LICENSE); EduWork core and third-party components keep their own licences — see [LICENSING.md](LICENSING.md).
