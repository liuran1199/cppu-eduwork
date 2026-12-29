# cppu-default-calendar

[English](README_EN.md)

CPPU 客户端「默认校历」插件：启动时如果还没有订阅这份校历，就自动添加一次，之后交给日历订阅服务定时刷新。

- 订阅地址：`https://jdwork.cppu.edu.cn/calendar/current.json`（固定地址，返回当前学年校历）
- 格式：`academic-calendar`（EduWork 校历 schemaVersion 2）
- 刷新周期：24 小时
- 已有同 URL 的订阅时不会重复添加；也不会修改用户已设置的名称 / 周期 / 启停状态
- 从旧默认（`2026-2027 校历` + `/calendar/2026-2027.json` + 24h + 启用）升级时：先成功添加 `current.json`，再把未改过的旧默认订阅**停用**（保留配置和历史，不删除）；改过名称/周期或停用的旧订阅保持原样，不再强塞 current
- 用户手动在「日历 → 日历来源」里删除该订阅后，下次启动会被重新添加

## 配置（`edition/distribution.json` 的 `config`）

| 字段 | 默认 | 说明 |
| --- | --- | --- |
| `label` | `学校校历` | 显示名称 |
| `url` | `https://jdwork.cppu.edu.cn/calendar/current.json` | 校历 JSON 地址（当前学年，服务端每年切换） |
| `format` | `academic-calendar` | 订阅格式 |
| `intervalHours` | `24` | 刷新周期（1–720） |
