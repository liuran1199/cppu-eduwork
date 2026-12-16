# JDwork AI 工作台

**简体中文** | [English](README_EN.md)

**CPPU的 DSH 教育发行版** — 基于 [EduWork](https://github.com/ECNU/EduWork) 教育发行版与 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 构建。

- 产品名（界面 / 窗口标题）：**JDwork AI 工作台**（`product.name`；0.1.0-dev.20261216.6 起）
- 发行身份（构建 / 目录名）：**JDwork**（`edition/distribution.json` 的 `id` 为 `jdwork`）
- 配色：**藏蓝 `cppu-navy`**（默认；设置 → 个性化 里还可选 蓝色 `dsh` / 红色 `ecnu-liwa`）
- 公版基线：EduWork 0.4.16

## 与 EduWork 的关系（引用说明）

本仓库是 [EduWork](https://github.com/ECNU/EduWork) 的**学校发行版**之一。EduWork 由华东师范大学开源，面向教育场景；本发行版遵循公版的教育发行版机制：

- 核心代码来自 EduWork 公版，由 `core.lock.json` 精确锁定；
- 学校专属能力通过 `edition/` 下的插件、技能与配置追加；
- 为支持学校自己的发行身份（`JDwork`）与品牌体验，我们在 fork [liuran1199/EduWork](https://github.com/liuran1199/EduWork) 上做了少量改动：`jdwork → JDwork` 名称映射、藏蓝主题 `cppu-navy`、欢迎语时间问候（带 CAS 姓名）、CI 离线验收开关、开发版 delta 增量包开关等；`core.lock.json` 指向该 fork 的提交。

**致谢**：EduWork（华东师范大学）与 DeepSeek Harness（DeepSeek）。EduWork 采用木兰宽松许可证第 2 版（MulanPSL-2.0），许可证与第三方声明见 [LICENSE](LICENSE)、[LICENSING.md](LICENSING.md) 与随包 `licenses/`。

## 这个发行版包含什么

- **品牌**：JDwork AI 工作台；藏蓝主题 `cppu-navy`（`#1c3f70` 主色 + 米白暖灰底色，另含深色模式）；校徽 Logo（`product.logoFile` = `examples/logo.png`）
- **CPPU 插件**（`edition/plugins/`）：
  - `cppu-policy-search` — 制度检索（工具 `cppu_policy_search` / `cppu_policy_read`）
  - `cppu-data-query` — 数据查询
- **CPPU 技能**（`edition/skills/`）：`policy-search`
- **学校统一身份认证**：`cppu-ai`（oidc-llm 协议 + 校内 CAS 桥接；登录后使用学校模型）
- **公版通用能力**：对话、日历、Knowledge Studio、文件 / 产物、权限模式、本地记忆、邮件助手等

## 服务地址（校内域名）

| 用途 | 地址 |
| --- | --- |
| 数据网关 | `https://jdwork.cppu.edu.cn` |
| 制度检索 | `https://jdwork.cppu.edu.cn/policy` |
| 签名配置内容源 | `https://jdwork.cppu.edu.cn/content`（当前 rev7） |
| 软件更新源 | `https://jdwork.cppu.edu.cn/updates/development/latest-windows-amd64.json`（静态 HTTPS，带 `deltas` 增量包） |
| 校徽 Logo | `https://jdwork.cppu.edu.cn/brand/logo.png` |

学校接入参数（机构地址、Client ID、模型目录）不打在源码里：首次启动时由**签名内容源**下发（见 `edition/desktop-020/publisher-bootstrap.json`）。早期的 [cppu-content](https://github.com/liuran1199/cppu-content) 仓库（rev2）仅作存档。

## 目录

| 路径 | 说明 |
| --- | --- |
| `edition/distribution.json` | 发行清单：品牌、插件、技能、资源 |
| `edition/plugins/` | CPPU 插件 |
| `edition/skills/` | CPPU 技能 |
| `edition/desktop/eduwork.jsonc` | 默认配置（机构目录为空；首启从签名源下载） |
| `edition/desktop-examples/` | 配置示例 + 校徽 `logo.png` |
| `core.lock.json` | 锁定的公版核心提交（我们的 fork） |
| `.github/workflows/development-windows.yml` | Windows 构建工作流（支持 `delta_from` / `delta_run_id`） |

## 构建与更新

- 构建：见 [docs/BUILD.md](docs/BUILD.md)。在 GitHub Actions 里手动触发 `Build CPPU desktop preview`，版本号用 `X.Y.Z-dev.YYYYMMDD.N`；带 `delta_from`（上一版）+ `delta_run_id` 会生成增量包。
- 更新：客户端「设置 → 关于 → 检查更新」同时检查**软件更新**与**配置内容更新**；配置类改动走内容源（免构建），客户端代码改动需重新构建并发布更新源。

## 安装与使用

Windows 预览版以便携 ZIP 分发：解压到**短英文路径**，运行 `EduWork-Electron.exe`（窗口显示「JDwork AI 工作台」）。首次启动会从签名内容源下载机构配置；登录选「统一认证登录」。

## 许可

本仓库原创贡献采用[木兰宽松许可证第 2 版](LICENSE)；EduWork 公版及第三方组件保留各自许可，详见 [LICENSING.md](LICENSING.md)。
