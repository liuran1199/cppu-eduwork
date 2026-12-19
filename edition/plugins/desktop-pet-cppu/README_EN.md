# CPPU desktop pet (JDwork edition)

[中文](README.md)

`@cppu/dsh-desktop-pet` is the desktop-pet plugin for the JDwork (CPPU) edition. It is based on EduWork's `@eduwork/dsh-desktop-pet` 0.1.7 and ships with the cppu-eduwork edition.

Five characters are built in: the four original CPPU concept characters 小盾 (`cppu-shield`, default), 小鸮 (`cppu-owl`), 小星火 (`cppu-spark`) and 小警熊 (`cppu-bear`), plus the restored original 大肥鱼 (`dafeiyu`, 14 animations).

Turn the pet on and pick a character in Settings → Desktop Pet. The pet is off by default; the default skin is 小盾.

## Host integration

- The Host registers the Cordis service `desktopServices` with `pet(request)`; the desktop shell owns the floating window, click-through, drag and position memory.
- Registered in `edition/distribution.json` as plugin id `cppu-desktop-pet`, package `@cppu/dsh-desktop-pet`; `retiredPluginIds` disables the old `eduwork-desktop-pet`.
- The Electron shell's `packageRoot` points to `@cppu/dsh-desktop-pet`.
- The shell loads `lib/page/` and `skins/` from this package.

## Skins

- Four CPPU concept skins: original SVG art (no third-party artwork), canvas 192×208; `skins/<id>/skin.json` plus ten state SVGs (`idle`, `think`, `attention`, `done`, `failed`, `sleep`, `drag`, `react`, `peek`, `greet`). Author: CPPU · JDwork contributors; license: CC-BY-4.0.
- 大肥鱼 (`dafeiyu`): restored unchanged from EduWork `@eduwork/dsh-desktop-pet` 0.1.7 (`skin.json` + 14 PNG sprite sheets). Character by ZipZipPipe; sprites from whale-girl (vlln, commit `2eca153`); MIT.

See [`skins/LICENSE`](skins/LICENSE) for the full attributions and both license texts. These concept skins are temporary until the student call for entries finishes.
