# 构建与发版

[返回项目首页](../README.md)

本仓库维护 `edition/` 下的机构发行配置、CPPU 插件与技能、品牌资源；公共核心来自 EduWork 公版，由 `core.lock.json` 精确锁定（指向我们的 fork [liuran1199/EduWork](https://github.com/liuran1199/EduWork) 的某个 commit）。

## 触发一次构建（GitHub Actions）

工作流：`.github/workflows/development-windows.yml`，名称 **`Build CPPU desktop preview`**（在 `main` 分支手动 `workflow_dispatch`）。

| 输入 | 说明 |
| --- | --- |
| `version` | 必填。测试版必须形如 `X.Y.Z-dev.YYYYMMDD.N`，例如 `0.1.0-dev.20261217.1` |
| `development` | 默认 `true`（测试版） |
| `platform` | 默认 `windows`；可选 `both` / `windows` / `macos` / `macos-arm64` / `macos-x64` |
| `delta_from` | 可选。上一版本号（如 `0.1.0-dev.20261216.10`），用于生成增量包 |
| `delta_run_id` | 可选。上一版构建的 GitHub Actions run id（其产物作为 delta 的基线） |

构建流程会按 `core.lock.json` 检出对应 commit 的核心，叠加 `edition/` 配置与插件，产出 Windows 绿色版 zip 与回执；填写 `delta_from` + `delta_run_id` 时额外产出增量包。

## 版本命名规则

- **测试版**：`X.Y.Z-dev.YYYYMMDD.N`。`X.Y.Z` 是版本基线（测试阶段从 `0.1.0` 起），`dev` 是测试版构建标记，`YYYYMMDD` 是构建日期（北京时间），`N` 是当天第 N 次构建（从 1 起，跨天重新计数）。
- 版本号**不带 `v` 前缀**：公告、下载页和文档统一写 `0.1.0-dev.…`。
- 修 bug / 小改：基线不变，只变日期 + 序号；大功能 / 里程碑：升 minor（如 `0.2.0-dev.YYYYMMDD.N`）。
- **RC（候选版）**：正式版前可选 `X.Y.0-rc.1` → `X.Y.0-rc.2` → `X.Y.0`；前提是 CI / 发布流程先支持 `-rc.N`（当前校验只接受 `-dev.YYYYMMDD.N`）。
- **正式版**：`1.0.0` 或 `X.Y.0`，不带 `-dev` / `-rc`，更新源切到 `stable` 通道（届时另开）。
- **Beta**：中文「测试版」的英文就是 Beta；当前不单独设 `-beta.N` 版本线，将来确有需要再引入（需先改 CI 与通道）。
- 对外只说「测试版」「测试阶段」；不用 Alpha、开发版、试用。`dev` / `development` / `preview` 只作内部技术标识。

## 发布到更新源

1. 从 Actions run 的 artifacts 取整包 zip 与回执（校验 SHA-256）。
2. 上传到更新源目录：`https://jdwork.cppu.edu.cn/updates/development/<version>/`。
3. 更新 `https://jdwork.cppu.edu.cn/updates/development/latest-windows-amd64.json`：写 `version`、整包地址 / 大小 / SHA-256，以及可选的 `deltas`（按旧版本到新版本的增量包）。
4. 客户端「设置 → 关于 → 检查更新」会读取该 manifest；有 delta 时优先增量。

> 更新源与内容源都在 `https://jdwork.cppu.edu.cn`（桥的 13000 端口静态服务）；`updates/` 目录约 4.3 GB。
> 更新器要求：artifact 的 URL 必须与 manifest 同域，且位于 `<base>/<channel>/` 下。

## 配置与内容更新（免构建）

机构地址、模型目录、品牌等可通过**签名内容源**（`https://jdwork.cppu.edu.cn/content`，当前 rev8）更新：
- 内容更新与客户端版本独立；
- 修改内容要提升对应修订号并重新签名；
- 客户端「检查更新」时一并检查内容更新（下次启动生效）。

## 提 PR

1. 从 `main` 切主题分支，保持 `core.lock.json` 与公版锁不变（除非确实要跟随上游升级）。
2. 按改动范围自测：插件 / 技能 / 配置 / 构建。
3. 提交 PR，说明改了什么、怎么验证；涉及界面或行为变化的附截图。
4. 详细约定见 [CONTRIBUTING.md](../CONTRIBUTING.md) 与 [AGENTS.md](../AGENTS.md)。

## 相关文档

- [使用指南](USER_GUIDE.md)
- [状态与路线图](STATUS.md)
- 公版构建文档：<https://github.com/ECNU/EduWork/blob/main/docs/BUILD.md>
