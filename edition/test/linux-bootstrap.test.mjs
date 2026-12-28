import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'))

test('Linux school bootstrap disables software updates while retaining the CPPU signed content source', async () => {
  const generic = await read('../desktop-020/publisher-bootstrap.json')
  const linux = await read('../desktop-020/publisher-bootstrap.linux.json')
  assert.equal(linux.schemaVersion, 1)
  assert.deepEqual(linux.updates, { provider: 'disabled' })
  assert.deepEqual(linux.contentUpdates, generic.contentUpdates)
  assert.equal(linux.contentUpdates.publisher, 'cppu')
  assert.equal(linux.contentUpdates.baseURL, 'https://jdwork.cppu.edu.cn/content')
  assert.equal(linux.contentUpdates.configuration, true)
  assert.equal(linux.contentUpdates.skills, false)
  for (const key of ['manifestURL', 'repository', 'releasesURL', 'defaultPolicy']) assert.equal(linux.updates[key], undefined)
  assert.equal(JSON.stringify(linux).includes('latest-windows-amd64'), false)
  const edition = await read('../distribution.json')
  assert.equal(edition.id, 'jdwork')
  assert.equal(edition.brand.product.name, 'JDwork-警大AI工作台')
})

test('the Linux workflow is separate from Windows and passes an explicit architecture', async () => {
  const workflow = await readFile(new URL('../../.github/workflows/development-linux.yml', import.meta.url), 'utf8')
  const windows = await readFile(new URL('../../.github/workflows/development-windows.yml', import.meta.url), 'utf8')
  assert.match(workflow, /ci-eduwork-linux-release\.mjs/)
  assert.match(workflow, /--arch "\$TARGET_ARCH"/)
  assert.match(workflow, /ubuntu-24\.04-arm/)
  assert.match(workflow, /aa-exec -p "\$EDUWORK_LINUX_CI_PROFILE" --/)
  assert.match(workflow, /acceptance-failure/)
  assert.match(workflow, /JDWORK_CI_OFFLINE_CONTENT: '1'/)
  assert.match(workflow, /jdwork-\$\{\{ matrix\.artifact \}\}-unsigned/)
  assert.match(workflow, /Test Linux packaging helpers/)
  assert.match(workflow, /jdwork-\$\{\{ matrix\.artifact \}\}-deb/)
  assert.match(workflow, /publish\/\*\.deb/)
  assert.match(workflow, /0\.1\.0-dev\.20261228\.2/)
  assert.doesNotMatch(workflow, /latest-windows-amd64|windows-unsigned/)
  assert.match(windows, /Build CPPU desktop preview/)
  assert.doesNotMatch(windows, /development-linux|--arch/)
})
