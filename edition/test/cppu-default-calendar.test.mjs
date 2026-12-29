import assert from 'node:assert/strict'
import test from 'node:test'
import { ensureDefaultFeed } from '../plugins/calendar-cppu-default/lib/index.js'

const current = 'https://jdwork.cppu.edu.cn/calendar/current.json'
const legacyUrl = 'https://jdwork.cppu.edu.cn/calendar/2026-2027.json'
const freshFeed = { label: '学校校历', url: current, format: 'academic-calendar', intervalHours: 24 }
const legacy = () => ({
  id: 'legacy-id', label: '2026-2027 校历', url: legacyUrl, format: 'academic-calendar',
  intervalHours: 24, enabled: true, lastSuccessAt: '2026-12-29T01:00:00.000Z', warnings: [],
})

function service(initial) {
  const feeds = initial.map(row => ({ ...row }))
  const calls = { add: [], update: [] }
  return {
    feeds: () => feeds.map(row => ({ ...row })), calls,
    addFeed: async feed => {
      calls.add.push({ ...feed })
      const saved = { ...feed, id: 'current-id', enabled: true, lastSuccessAt: '2026-12-29T02:00:00.000Z' }
      feeds.push(saved)
      return { feed: saved, refresh: { state: 'ready' } }
    },
    updateFeed: async (id, patch) => {
      calls.update.push([id, patch])
      const row = feeds.find(item => item.id === id)
      Object.assign(row, patch)
      return { ...row }
    },
  }
}

test('fresh install subscribes the fixed current URL with years-free label', async () => {
  const svc = service([])
  await ensureDefaultFeed({ calendarSubscriptions: svc }, freshFeed)
  assert.deepEqual(svc.calls.add, [freshFeed])
  assert.deepEqual(svc.calls.update, [])
  assert.equal(svc.feeds().length, 1)
  assert.equal(svc.feeds()[0].url, current)
})

test('an existing current subscription is never duplicated or edited', async () => {
  const existing = { ...freshFeed, id: 'current-id', enabled: false, label: 'my label', intervalHours: 72 }
  const svc = service([existing])
  await ensureDefaultFeed({ calendarSubscriptions: svc }, freshFeed)
  assert.deepEqual(svc.calls.add, [])
  assert.deepEqual(svc.calls.update, [])
  assert.deepEqual(svc.feeds()[0], existing)
})

test('the untouched enabled legacy default is paused after current is added and its history is kept', async () => {
  const old = legacy()
  const svc = service([old])
  await ensureDefaultFeed({ calendarSubscriptions: svc }, freshFeed)
  assert.deepEqual(svc.calls.add, [freshFeed])
  assert.deepEqual(svc.calls.update, [['legacy-id', { enabled: false }]])
  const feeds = svc.feeds()
  assert.equal(feeds.length, 2)
  assert.equal(feeds[0].enabled, false)
  assert.equal(feeds[0].lastSuccessAt, old.lastSuccessAt)
  assert.equal(feeds[0].label, old.label)
  assert.equal(feeds[1].enabled, true)
})

test('a legacy default the user relabelled, rescheduled, disabled or authorized is left alone', async () => {
  for (const change of [
    { label: '我改过的名字' }, { intervalHours: 72 }, { enabled: false }, { format: 'ics' },
    { authorization: { profileID: 'school', account: 'someone' } },
  ]) {
    const svc = service([{ ...legacy(), ...change }])
    await ensureDefaultFeed({ calendarSubscriptions: svc }, freshFeed)
    assert.deepEqual(svc.calls.add, [], JSON.stringify(change))
    assert.deepEqual(svc.calls.update, [], JSON.stringify(change))
    assert.equal(svc.feeds()[0].enabled, change.enabled ?? true)
  }
})

test('a second legacy row with a different shape still blocks auto migration without mutation', async () => {
  const svc = service([legacy(), { ...legacy(), id: 'custom-legacy-id', label: '自建 26-27' }])
  await ensureDefaultFeed({ calendarSubscriptions: svc }, freshFeed)
  assert.deepEqual(svc.calls.add, [])
  assert.deepEqual(svc.calls.update, [])
  assert.equal(svc.feeds().length, 2)
})

test('the old default is disabled only after current has been added successfully', async () => {
  const old = legacy()
  const events = []
  const svc = {
    feeds: () => [old], calls: events,
    addFeed: async feed => { events.push('add-current'); return { feed: { ...feed, id: 'current-id' }, refresh: {} } },
    updateFeed: async () => { events.push('disable-legacy') },
  }
  await ensureDefaultFeed({ calendarSubscriptions: svc }, freshFeed)
  assert.deepEqual(events, ['add-current', 'disable-legacy'])
})
