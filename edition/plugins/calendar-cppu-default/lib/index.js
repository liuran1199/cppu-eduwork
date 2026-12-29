// 默认校历：客户端启动时，若还没有订阅这份校历，就自动添加一次（之后交给日历订阅服务定时刷新）。
// 判重按 URL：已有同 URL 的订阅（无论名称、周期、是否停用）就不动，避免覆盖用户自己的设置。
export const name = 'cppu-default-calendar'
export const inject = ['calendarSubscriptions']

const DEFAULTS = {
  label: '学校校历',
  url: 'https://jdwork.cppu.edu.cn/calendar/current.json',
  format: 'academic-calendar',
  intervalHours: 24,
}

// The only subscription that may be auto-migrated. Keep this legacy shape
// exact: if the user changed its label/interval or disabled it, it is their
// choice and this plugin must not alter or delete it.
const LEGACY_DEFAULT_FEED = {
  label: '2026-2027 校历',
  url: 'https://jdwork.cppu.edu.cn/calendar/2026-2027.json',
  format: 'academic-calendar',
  intervalHours: 24,
  enabled: true,
}

function normalizeUrl(value) {
  try { return new URL(String(value)).href } catch { return String(value || '') }
}

function sleep(ms) {
  return new Promise((resolve) => { const t = setTimeout(resolve, ms); t.unref?.() })
}

function isExactLegacyDefault(feed) {
  return feed.label === LEGACY_DEFAULT_FEED.label &&
    normalizeUrl(feed.url) === normalizeUrl(LEGACY_DEFAULT_FEED.url) &&
    feed.format === LEGACY_DEFAULT_FEED.format &&
    Number(feed.intervalHours) === LEGACY_DEFAULT_FEED.intervalHours &&
    feed.enabled === true && !feed.authorization
}

export async function ensureDefaultFeed(ctx, feed) {
  const svc = ctx.calendarSubscriptions
  if (!svc || typeof svc.feeds !== 'function') return
  // 等订阅表加载完再判重，否则会误判为空、把用户改过的订阅配置覆盖回默认值。
  try { if (svc.ready && typeof svc.ready.then === 'function') await svc.ready } catch { /* ignore */ }
  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      const feeds = svc.feeds() || []
      if (feeds.some((f) => normalizeUrl(f.url) === normalizeUrl(feed.url))) return
      const legacy = feeds.filter((f) => normalizeUrl(f.url) === normalizeUrl(LEGACY_DEFAULT_FEED.url))
      // A changed/paused old default belongs to the user. Leave it alone and
      // do not add another active copy (which would show duplicate events).
      if (legacy.some((f) => !isExactLegacyDefault(f))) return
      await svc.addFeed(feed)
      // Add current first; only then pause the untouched legacy feed. Its
      // config and cached history stay in place (not deleted).
      for (const old of legacy) await svc.updateFeed(old.id, { enabled: false })
      return
    } catch (err) {
      const message = err && err.message ? err.message : String(err)
      // academic-calendar 格式可能比本插件晚注册：等一会再试
      if (attempt < 5 && /未登记的日历订阅格式|unknown.*format/i.test(message)) {
        await sleep(2000)
        continue
      }
      try { ctx.logger?.warn?.(`cppu-default-calendar: ${message}`) } catch { /* ignore */ }
      return
    }
  }
}

export function apply(ctx, config = {}) {
  const feed = {
    label: (config && config.label) || DEFAULTS.label,
    url: (config && config.url) || DEFAULTS.url,
    format: (config && config.format) || DEFAULTS.format,
    intervalHours: Number(config && config.intervalHours) || DEFAULTS.intervalHours,
  }
  void ensureDefaultFeed(ctx, feed)
}
