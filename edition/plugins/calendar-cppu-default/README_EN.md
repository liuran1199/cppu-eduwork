# cppu-default-calendar

[简体中文](README.md) | **English**

Default academic-calendar plugin for the CPPU client: on startup, if this calendar has not been subscribed yet, it adds the subscription once and lets the calendar-subscription service refresh it on schedule.

- Feed URL: `https://jdwork.cppu.edu.cn/calendar/2026-2027.json`
- Format: `academic-calendar` (EduWork academic-calendar schemaVersion 2)
- Refresh interval: 24 hours
- If a feed with the same URL already exists, nothing is added and its label / interval / enabled state are left untouched
- If the user removes the feed in Calendar → Calendar sources, it is added again on the next start

## Configuration (`config` of this plugin in `edition/distribution.json`)

| Field | Default | Description |
| --- | --- | --- |
| `label` | `2026-2027 校历` | Display name |
| `url` | `https://jdwork.cppu.edu.cn/calendar/2026-2027.json` | Calendar JSON URL |
| `format` | `academic-calendar` | Subscription format |
| `intervalHours` | `24` | Refresh interval (1–720) |
