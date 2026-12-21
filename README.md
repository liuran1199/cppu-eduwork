# JDwork-警大AI工作台

**简体中文** | [English](README_EN.md)

**CPPU 的 DSH 教育发行版** —— 由学校自主开发的校内 AI 工作台。基于 [EduWork](https://github.com/ECNU/EduWork) 教育发行版与 [DeepSeek Harness（DSH）](https://github.com/deepseek-ai/deepseek-harness) 构建，接入学校统一身份认证，模型调用经校内网关。

> **当前为测试版**：仅面向申请通过并列入名单的师生开放，每人每天 100 积分。
> 测试版使用的是 **DeepSeek 官网模型**（deepseek-flash、deepseek-v4-pro），**仅供功能测试**。请注意数据安全：请勿上传涉密信息、敏感文件或他人个人信息，也不要输入账号密码等敏感凭据。

## 立即体验

| 入口 | 地址 |
| --- | --- |
| 门户首页 | <https://ai.cppu.edu.cn/> |
| 下载测试版 · 申请测试 | <https://ai.cppu.edu.cn/download> |
| 使用指南 | <https://ai.cppu.edu.cn/guide> |
| 常见问题 | <https://ai.cppu.edu.cn/faq> |
| 积分与用量 | <https://ai.cppu.edu.cn/quota> |
| 校园数据（即将开放） | <https://ai.cppu.edu.cn/data> |
| 科研工具与智能体平台 | <https://ai.cppu.edu.cn/tools> |

**申请测试**：在下载页填写姓名、单位（学院 / 部门）和学校邮箱提交申请；管理员审核通过后，用学校统一身份认证登录即可（邮箱前缀即学工号）。

## 这个发行版包含什么

- **品牌**：JDwork-警大AI工作台；主题配色 5 套：藏蓝·月白 `cppu-navy`（默认，`#1c3f70` 主色 + 月白提亮底）、松青 `cppu-pine`、桂金 `cppu-osmanthus`、紫藤 `cppu-wisteria`、丹枫 `cppu-maple`，另含深色模式；校徽 Logo
- **学校统一身份认证**：`cppu-ai`（oidc-llm 协议 + 校内 CAS 桥接；登录后使用学校模型）
- **CPPU 插件**（`edition/plugins/`）：
  - 知识中心检索 — 正式制度、通知公告、官网新闻（`cppu_knowledge_search` / `cppu_knowledge_read`；为兼容旧配置，插件 id 仍为 `cppu-policy-search`）
  - `cppu-data-query` — 数据查询（`cppu_data_query`、`cppu_my_quota` 每日积分 / 用量显示）
  - `cppu-default-calendar` — 默认校历：首次启动自动订阅 2026-2027 校历（`/calendar/2026-2027.json`）
  - `cppu-desktop-pet` — 桌面宠物：4 款 CPPU 概念形象（小盾 默认 / 小鸮 / 小星火 / 小警熊）+ 原版「大肥鱼」`dafeiyu`，默认关闭
- **CPPU 技能**（`edition/skills/`）：`cppu-knowledge-search`
- **校历**：2026-2027 学年校历 JSON 已发布（<https://ai.cppu.edu.cn/calendar/>，`academic-calendar` schemaVersion 2），可在「日历 → 日历来源 → 选择校历」订阅（`.12` 起新装默认自动订阅）
- **公版通用能力**：对话、文件阅读、技能与插件、知识库、自动化任务、日历、Knowledge Studio、文件 / 产物、权限模式、本地记忆、邮件助手等
- **每日积分**：每人每天 100 积分，每天 0:00 重置；设置 → 通用设置 / 账号菜单可看今日用量

> 数据查询（测试期演示数据）、真实数据接入等进展见 [docs/STATUS.md](docs/STATUS.md)。

## 与 EduWork 的关系（引用说明）

本仓库是 [EduWork](https://github.com/ECNU/EduWork) 的**学校发行版**之一。EduWork 由华东师范大学开源，面向教育场景；本发行版遵循公版的教育发行版机制：

- 核心代码来自 EduWork 公版，由 `core.lock.json` 精确锁定；
- 学校专属能力通过 `edition/` 下的插件、技能与配置追加；
- 为支持学校自己的发行身份（`JDwork`）与品牌体验，我们在 fork [liuran1199/EduWork](https://github.com/liuran1199/EduWork) 上做了少量改动：`jdwork → JDwork` 名称映射、5 套主题配色 `cppu-navy` / `cppu-pine` / `cppu-osmanthus` / `cppu-wisteria` / `cppu-maple`、CI 离线验收开关、测试版 delta 增量包开关等；`core.lock.json` 指向该 fork 的提交。

**致谢**：EduWork（华东师范大学）与 DeepSeek Harness（DeepSeek）。EduWork 采用木兰宽松许可证第 2 版（MulanPSL-2.0），许可证与第三方声明见 [LICENSE](LICENSE)、[LICENSING.md](LICENSING.md) 与随包 `licenses/`。

## 服务地址（校内）

| 用途 | 地址 |
| --- | --- |
| 门户（主入口） | `https://ai.cppu.edu.cn`（`https://jdwork.cppu.edu.cn` 同站） |
| 数据网关 | `https://jdwork.cppu.edu.cn` |
| 下载页 / 申请测试 | `https://ai.cppu.edu.cn/download` |
| 校历 JSON | `https://ai.cppu.edu.cn/calendar/`（`index.json` + 各学年） |
| 知识中心 | `https://jdwork.cppu.edu.cn/knowledge/` |
| 签名配置内容源 | `https://jdwork.cppu.edu.cn/content`（当前 rev10） |
| 软件更新源 | `https://jdwork.cppu.edu.cn/updates/development/latest-windows-amd64.json` |
| 校徽 Logo | `https://jdwork.cppu.edu.cn/brand/logo.png` |

学校接入参数（机构地址、Client ID、模型目录）不打在源码里：首次启动时由**签名内容源**下发（见 `edition/desktop-020/publisher-bootstrap.json`）。

## 目录

| 路径 | 说明 |
| --- | --- |
| `edition/distribution.json` | 发行清单：品牌、插件、技能、资源 |
| `edition/plugins/tool-cppu-knowledge-search/` | 知识中心检索 / 原文核对插件（正式制度、通知公告、官网新闻） |
| `edition/plugins/tool-cppu-data-query/` | 数据查询 + 积分/用量显示插件 |
| `edition/plugins/calendar-cppu-default/` | 默认校历插件（首次启动自动订阅） |
| `edition/plugins/desktop-pet-cppu/` | 桌面宠物插件（CPPU 版，4 款概念皮肤 + 原版大肥鱼） |
| `edition/skills/cppu-knowledge-search/` | 知识中心检索与引用技能 |
| `edition/desktop/eduwork.jsonc` | 默认配置（机构目录为空；首启从签名源下载） |
| `edition/desktop-examples/` | 配置示例 + 校徽 `logo.png` |
| `core.lock.json` | 锁定的公版核心提交（我们的 fork） |
| `.github/workflows/development-windows.yml` | Windows 构建工作流（`Build CPPU desktop preview`） |
| `docs/USER_GUIDE.md` | 使用指南 |
| `docs/BUILD.md` | 构建与发版 |
| `docs/STATUS.md` | 当前进展、已知限制与路线图 |

> 说明：`edition/` 下还保留着从 EduWork-ECNU 继承来的其他插件、技能与仓库级文档（未列入 `distribution.json`，不会装配启用）；本发行版实际启用的只有上表列出的 CPPU 插件与技能。

## 构建与更新

- 构建：见 [docs/BUILD.md](docs/BUILD.md)。在 GitHub Actions 运行 `Build CPPU desktop preview`，版本号用 `X.Y.Z-dev.YYYYMMDD.N`；带 `delta_from` + `delta_run_id` 会生成增量包。
- 更新：客户端「设置 → 关于 → 检查更新」同时检查**软件更新**与**配置内容更新**；配置类改动走内容源（免构建），客户端代码改动需重新构建并发布更新源。

## 参与贡献与反馈

- 欢迎提交 Issue 与 Pull Request：功能建议、缺陷修复、文档完善、新的插件与技能，都欢迎。提交前请先读 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 反馈问题时请附：学工号、电脑系统、什么情况下出的问题、截图；**不要**在 Issue / PR 里提交账号密码、令牌、密钥或真实个人数据。
- 联系邮箱：<itservice@cppu.edu.cn>
- 测试期功能会持续调整，相关数据亦可能重置；请以门户公告与页面说明为准。

## 许可

本仓库原创贡献采用[木兰宽松许可证第 2 版](LICENSE)；EduWork 公版及第三方组件保留各自许可，详见 [LICENSING.md](LICENSING.md)。
