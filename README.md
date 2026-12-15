# JDwork AI · JDwork

**简体中文** | [English](README_EN.md)

**CPPU的 DSH 教育发行版** — 基于 [EduWork](https://github.com/ECNU/EduWork) 教育发行版与 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 构建。

- 产品名（界面/窗口标题）：**JDwork AI**
- 发行身份（构建/目录名）：**JDwork**（`edition/distribution.json` 的 `id` 为 `jdwork`）
- 公版基线：EduWork 0.4.16

## 与 EduWork 的关系（引用说明）

本仓库是 [EduWork](https://github.com/ECNU/EduWork) 的**学校发行版**之一。EduWork 由华东师范大学开源，面向教育场景；本发行版遵循公版的教育发行版机制：

- 核心代码来自 EduWork 公版，由 `core.lock.json` 精确锁定；
- 学校专属能力通过 `edition/` 下的插件、技能与配置追加，不复制修改核心代码；
- 为了支持学校自己的发行身份（`JDwork`），我们在 [liuran1199/EduWork](https://github.com/liuran1199/EduWork) 中对公版构建脚本做了最小改动（新增 `jdwork → JDwork` 的名称映射），`core.lock.json` 即指向该提交。

**致谢**：EduWork（华东师范大学）与 DeepSeek Harness（DeepSeek）为本发行版提供了基础。EduWork 采用木兰宽松许可证第 2 版（MulanPSL-2.0），许可证与第三方声明见 [LICENSE](LICENSE)、[LICENSING.md](LICENSING.md) 与随包 `licenses/`。

## 这个发行版包含什么

- **品牌**：JDwork AI（蓝色 `dsh` 主题）
- **CPPU 插件**（`edition/plugins/`）：
  - `cppu-policy-search` — 制度检索（工具 `cppu_policy_search` / `cppu_policy_read`）
  - `cppu-data-query` — 数据查询
- **CPPU 技能**（`edition/skills/`）：`policy-search`
- **学校统一身份认证**：`police-ai`（oidc-llm 协议 + 校内 CAS 桥接；登录后使用学校模型）
- **公版通用能力**：对话、Knowledge Studio、文件/产物、权限模式、本地记忆、邮件助手等

学校接入参数（机构地址、Client ID、模型目录）不打在源码里：首次启动时由**签名内容源**下发（见 `edition/desktop-020/publisher-bootstrap.json`，内容发布在 [cppu-content](https://github.com/liuran1199/cppu-content)）。

## 目录

| 路径 | 说明 |
| --- | --- |
| `edition/distribution.json` | 发行清单：品牌、插件、技能、资源 |
| `edition/plugins/` | CPPU 插件 |
| `edition/skills/` | CPPU 技能 |
| `edition/desktop/eduwork.jsonc` | 默认配置（机构目录为空；首启从签名源下载） |
| `edition/desktop-examples/` | 配置示例 |
| `core.lock.json` | 锁定的公版核心提交（我们的 fork） |
| `.github/workflows/development-windows.yml` | Windows 构建工作流 |

## 构建

构建步骤见 [docs/BUILD.md](docs/BUILD.md)。在 GitHub Actions 里手动触发 `Build CPPU desktop preview`，版本号用 `X.Y.Z-dev.YYYYMMDD.N`。

## 安装与使用

Windows 预览版以便携 ZIP 分发：解压到**短英文路径**，运行 `EduWork-Electron.exe`（窗口显示「JDwork AI」）。首次启动会联网从签名内容源下载机构配置；登录选「统一认证登录」。

## 许可

本仓库原创贡献采用[木兰宽松许可证第 2 版](LICENSE)；EduWork 公版及第三方组件保留各自许可，详见 [LICENSING.md](LICENSING.md)。
