# CPPU desktop pet (JDwork edition)

[中文](README.md)

`@cppu/dsh-desktop-pet` is the desktop-pet plugin for the JDwork (CPPU) edition. It is based on EduWork's `@eduwork/dsh-desktop-pet` 0.1.7 and ships with the cppu-eduwork edition.

Four original concept characters are built in: 小盾 (`cppu-shield`, default), 小鸮 (`cppu-owl`), 小星火 (`cppu-spark`) and 小警熊 (`cppu-bear`).

Turn the pet on and pick a character in Settings → Desktop Pet. The pet is off by default; the default skin is 小盾.

## Host integration

- The Host registers the Cordis service `desktopServices` with `pet(request)`; the desktop shell owns the floating window, click-through, drag and position memory.
- Registered in `edition/distribution.json` as plugin id `cppu-desktop-pet`, package `@cppu/dsh-desktop-pet`; `retiredPluginIds` disables the old `eduwork-desktop-pet`.
- The Electron shell's `packageRoot` points to `@cppu/dsh-desktop-pet`.
- The shell loads `lib/page/` and `skins/` from this package.

## Skins

All four skins are original SVG concept art for this distribution (no third-party artwork), canvas 192×208: `skins/<id>/skin.json` plus ten state SVGs (`idle`, `think`, `attention`, `done`, `failed`, `sleep`, `drag`, `react`, `peek`, `greet`).

Author: CPPU · JDwork contributors; license: CC-BY-4.0 (see [`skins/LICENSE`](skins/LICENSE)). These are temporary concepts until the student call for entries finishes.
