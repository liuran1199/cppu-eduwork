# cppu-default-calendar

[English](README_EN.md)

CPPU 客户端「默认校历」插件：启动时如果还没有订阅这份校历，就自动添加一次，之后交给日历订阅服务定时刷新。

- 订阅地址：`https://jdwork.cppu.edu.cn/calendar/2026-2027.json`
- 格式：`academic-calendar`（EduWork 校历 schemaVersion 2）
- 刷新周期：24 小时
- 已有同 URL 的订阅时不会重复添加；也不会修改用户已设置的名称 / 周期 / 启停状态
- 用户手动在「日历 → 日历来源」里删除该订阅后，下次启动会被重新添加

## 配置（`edition/distribution.json` 的 `config`）

| 字段 | 默认 | 说明 |
| --- | --- | --- |
| `label` | `2026-2027 校历` | 显示名称 |
| `url` | `https://jdwork.cppu.edu.cn/calendar/2026-2027.json` | 校历 JSON 地址 |
| `format` | `academic-calendar` | 订阅格式 |
| `intervalHours` | `24` | 刷新周期（1–720） |
