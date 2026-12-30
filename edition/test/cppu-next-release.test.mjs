import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = async path => readFile(new URL(path, import.meta.url), 'utf8')

test('remote access stays selectable but defaults off; other confirmed defaults stay unchanged', async () => {
  const distribution = JSON.parse(await read('../distribution.json'))
  assert.equal(distribution.extensionDefaults['@eduwork/dsh-remote-access'], false)
  assert.equal(distribution.extensionDefaults['@eduwork/dsh-mail'], false)
  assert.equal(distribution.extensionDefaults['@eduwork/dsh-literature'], false)
  assert.ok(!(distribution.excludedOptionalBundles ?? []).includes('@eduwork/dsh-remote-access'))
  assert.ok(!distribution.retiredPluginIds.includes('eduwork-remote-access'))
})

test('all calendar presets point at the fixed current URL with a year-free label', async () => {
  const distribution = JSON.parse(await read('../distribution.json'))
  const plugin = distribution.plugins.find(row => row.id === 'cppu-default-calendar')
  assert.deepEqual(plugin.config, {
    label: '学校校历', url: 'https://jdwork.cppu.edu.cn/calendar/current.json',
    format: 'academic-calendar', intervalHours: 24,
  })
  for (const [file, pattern] of [
    ['../desktop/eduwork.jsonc', /"label": "学校校历",\s*"url": "https:\/\/jdwork\.cppu\.edu\.cn\/calendar\/current\.json"/],
    ['../desktop-examples/cppu.jsonc', /"label": "学校校历", "url": "https:\/\/jdwork\.cppu\.edu\.cn\/calendar\/current\.json"/],
  ]) assert.match(await read(file), pattern, file)
})

test('data query exposes onestop tools with args passthrough and catalog discovery', async () => {
  const tool = await read('../plugins/tool-cppu-data-query/lib/index.js')
  assert.doesNotMatch(tool, /尚未开放/)
  assert.doesNotMatch(tool, /演示数据|\(mock\)|测试期均为演示数据|mock 数据/)
  assert.match(tool, /name: 'cppu_data_query'/)
  assert.match(tool, /name: 'cppu_my_quota'/)
  for (const term of ['onestop', 'my_affairs', 'my_affair_detail', 'my_todos', 'catalog']) assert.match(tool, new RegExp(term))
  assert.match(tool, /args: \{ type: 'object'/)
  for (const file of ['../../README.md', '../../docs/STATUS.md']) {
    const text = await read(file)
    assert.match(text, /onestop|一网通办/, file)
    assert.doesNotMatch(text.replace(/^\| 2026-.*$/gm, ''), /演示数据|测试期.*mock|测试中.*演示/, file)
  }
})

test('Linux test-build reminder reads only the fixed UOS manifest and opens the official download page', async () => {
  const distribution = JSON.parse(await read('../distribution.json'))
  assert.deepEqual(distribution.linuxUpdateNotice, {
    manifestURL: 'https://jdwork.cppu.edu.cn/updates/development/latest-uos.json',
    downloadPageURL: 'https://jdwork.cppu.edu.cn/download',
    intervalHours: 24,
    initialDelaySeconds: 5,
  })
  assert.equal(distribution.linuxUpdateNotice.manifestURL.includes('windows'), false)
  assert.equal('automaticDownload' in distribution.linuxUpdateNotice, false)
  assert.equal('install' in distribution.linuxUpdateNotice, false)
})
