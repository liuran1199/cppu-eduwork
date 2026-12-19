# CPPU 桌面宠物（JDwork 版）

[English](README_EN.md)

`@cppu/dsh-desktop-pet` 是 JDwork 桌面宠物插件（CPPU edition），基于 EduWork 的 `@eduwork/dsh-desktop-pet` 0.1.7 改写，随 cppu-eduwork 的 edition 一起分发。

内置 5 款形象：4 款 CPPU 原创概念形象，加上恢复的原版「大肥鱼」：

| 形象 | ID | 一句话 |
|---|---|---|
| 小盾 | `cppu-shield`（默认） | 从盾牌里蹦出来的小护卫 |
| 小鸮 | `cppu-owl` | 戴大檐帽的夜班小学者 |
| 小星火 | `cppu-spark` | 会发光的提醒员 |
| 小警熊 | `cppu-bear` | 穿藏蓝制服的值班小熊 |
| 大肥鱼 | `dafeiyu` | 原版内置的鲸鱼娘（14 个动画，原样恢复） |

在“设置 → 桌面宠物”里开启并更换形象；默认关闭，默认形象为小盾。待机、思考、需要你、完成、出错、打盹等状态行为沿用原版。

## 宿主集成

- Host 注册 Cordis 服务 `desktopServices`，提供 `pet(request)`；桌面壳负责透明悬浮窗、点击穿透、拖拽和位置记忆。
- 在 `edition/distribution.json` 中以插件 id `cppu-desktop-pet`、包名 `@cppu/dsh-desktop-pet` 注册；`retiredPluginIds` 停用原 `eduwork-desktop-pet`。
- 桌面壳 `dsh-electron/src/product.mjs` 的 `packageRoot` 指向 `@cppu/dsh-desktop-pet`。
- 桌面壳从本包加载 `lib/page/` 和 `skins/`。

## 形象包

- 4 款 CPPU 原创形象：SVG 概念稿（无第三方美术素材），画布 192×208；`skins/<id>/skin.json` + 10 个状态 SVG：`idle`、`think`、`attention`、`done`、`failed`、`sleep`、`drag`、`react`、`peek`、`greet`。作者：CPPU · JDwork contributors；许可：CC-BY-4.0。
- 原版「大肥鱼」：`skins/dafeiyu/`，原样恢复自 EduWork `@eduwork/dsh-desktop-pet` 0.1.7（`skin.json` + 14 张 PNG 精灵图）。角色 ZipZipPipe；精灵图来自 whale-girl（vlln，commit `2eca153`）；MIT。

完整署名和两份许可原文见 [`skins/LICENSE`](skins/LICENSE)。等学生征集完成后会换成学生设计的形象。
