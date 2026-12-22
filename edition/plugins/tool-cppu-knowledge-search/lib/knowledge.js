// Pure request/formatting helpers for the CPPU knowledge-center tools.
// This file intentionally has no DSH imports so it can be unit-tested directly.

export const DEFAULT_LIMIT = 6
export const MAX_LIMIT = 10
export const READ_DEFAULT_LIMIT = 4
export const READ_MAX_LIMIT = 8

const SCOPES = new Set(['all', 'policy', 'notice', 'news', 'guide', 'info'])
const SOURCES = new Set(['cppu-www', 'cppu-wechat', 'cppu-service', 'policy-legacy'])
const SORT_MODES = new Set(['relevance', 'recent'])
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

const SCOPE_LABEL = {
  all: '全部来源',
  policy: '正式制度',
  notice: '通知公告',
  news: '官网新闻与学校官微',
  guide: '一网通办办事指南',
  info: '官网信息',
}

const SOURCE_LABEL = {
  'cppu-www': '学校官网',
  'cppu-wechat': '学校官方微信公众号',
  'cppu-service': '一网通办',
  'policy-legacy': '正式制度库',
}

const POLICY_SOURCE_NOTE = '学校规章制度原文入口（学校规章制度栏目，需微信或企业微信授权；栏目入口，不是单篇原文链接）'

function text(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function record(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {}
}

function integer(value, fallback, min, max) {
  if (value === undefined || value === null || value === '') return fallback
  const n = Number(value)
  if (!Number.isFinite(n)) return fallback
  return Math.max(min, Math.min(max, Math.trunc(n)))
}

function validDate(value) {
  if (!DATE_RE.test(value)) return false
  const parsed = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

function indentBlock(value) {
  const source = typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : ''
  if (source === '') return '  （结果未提供原文片段）'
  return source.split('\n').map(line => `  ${line}`).join('\n')
}

function metadataOf(item) {
  return record(item.metadata)
}

function contentKind(item) {
  return text(item.content_type)
}

function typeLabel(item) {
  const kind = contentKind(item)
  if (kind === 'policy') {
    return `正式制度${text(item.validity) === 'current' ? '（现行有效）' : ''}`
  }
  if (kind === 'notice') return '通知公告（非现行制度，不能作为制度依据）'
  if (kind === 'news' && text(item.source_id) === 'cppu-wechat') {
    return '学校官微（官方宣传信息，非现行制度，不能作为制度依据）'
  }
  if (kind === 'news') return '官网新闻（非现行制度，不能作为制度依据）'
  if (kind === 'guide') return '一网通办办事指南（需登录统一身份认证，不能作为制度条文）'
  if (kind === 'info') return '官网信息（非制度依据）'
  return '未分类信息（不能作为制度依据）'
}

function locationLabel(item) {
  const article = text(item.article_no)
  if (article !== '') return article
  const section = text(item.section)
  if (section !== '') return section
  return ''
}

function sourceLines(item) {
  const lines = []
  const meta = metadataOf(item)
  const kind = contentKind(item)
  if (kind === 'policy') {
    lines.push(`来源：${POLICY_SOURCE_NOTE}`)
    if (typeof item.url === 'string' && item.url !== '') lines.push(`链接：${item.url}`)
    const pdf = text(meta.source_pdf)
    const page = meta.source_page === undefined || meta.source_page === null ? '' : String(meta.source_page)
    if (pdf !== '' || page !== '') {
      lines.push(`出处：${[pdf, page === '' ? '' : `第${page}页`].filter(Boolean).join('，')}`)
    }
  } else if (kind === 'guide') {
    const department = text(meta.department)
    const serviceType = text(meta.service_type)
    const audience = text(meta.audience)
    const category = text(item.category) || text(meta.service_category)
    if (department !== '') lines.push(`办理单位：${department}`)
    if (serviceType !== '' || audience !== '') {
      lines.push([serviceType === '' ? '' : `事项类型：${serviceType}`, audience === '' ? '' : `适用对象：${audience}`].filter(Boolean).join(' ｜ '))
    }
    if (category !== '') lines.push(`事项分类：${category}`)
    const exported = text(meta.exported_at)
    lines.push(`指南来源：一网通办办事指南${exported === '' ? '' : `（${exported} 导出快照）`}`)
    lines.push('访问提示：需登录学校统一身份认证后访问；知识中心不代登录、不读取登录后页面，服务对象、流程与材料以平台当前页面为准。')
    if (typeof item.url === 'string' && item.url !== '') lines.push(`官方直达链接（需登录）：${item.url}`)
    else lines.push('该事项暂无可用的官方直达链接，请到一网通办平台（https://service.cppu.edu.cn）搜索该事项。')
    const accessNote = text(meta.access_note)
    if (accessNote !== '' && accessNote !== '需登录学校统一身份认证后访问；服务对象、流程与材料以平台当前页面为准。') {
      lines.push(`访问说明：${accessNote}`)
    }
  } else if (kind === 'news' && text(item.source_id) === 'cppu-wechat') {
    const account = text(meta.account) || '学校官方微信公众号'
    lines.push(`来源：官方微信公众号「${account}」`)
    const category = text(item.category) || text(meta.column)
    if (category !== '') lines.push(`栏目：${category}`)
    if (typeof item.url === 'string' && item.url !== '') lines.push(`微信原文链接：${item.url}`)
    const accessNote = text(meta.access_note)
    if (accessNote !== '') lines.push(`说明：${accessNote}`)
  } else {
    const unit = text(meta.unit)
    const category = text(item.category) || text(meta.column)
    if (unit !== '') lines.push(`发布单位：${unit}`)
    if (category !== '') lines.push(`栏目：${category}`)
    if (typeof item.url === 'string' && item.url !== '') lines.push(`原文链接：${item.url}`)
  }
  return lines
}

function metadataLines(item) {
  const lines = []
  const date = text(item.published_at)
  if (date !== '') lines.push(`发布日期：${date}`)
  const docNo = text(item.doc_no)
  if (docNo !== '') lines.push(`文号：${docNo}`)
  const location = locationLabel(item)
  if (location !== '') lines.push(`命中位置：${location}`)
  return lines
}

function itemBlock(item, index) {
  const title = text(item.title) || '（未提供标题）'
  const lines = [`[${index}] 《${title}》`, `类型：${typeLabel(item)}`]
  const meta = metadataLines(item)
  if (meta.length > 0) lines.push(meta.join(' ｜ '))
  lines.push(...sourceLines(item))
  lines.push('摘录：')
  lines.push(indentBlock(item.text))
  const ids = []
  if (text(item.doc_id) !== '') ids.push(`doc_id=${item.doc_id}`)
  if (text(item.chunk_id) !== '') ids.push(`chunk_id=${item.chunk_id}`)
  if (ids.length > 0) lines.push(ids.join(' ｜ '))
  return lines.join('\n')
}

export function normalizeBaseURL(value) {
  return text(value).replace(/\/+$/, '')
}

/**
 * Existing installations keep the old plugin config key and its /policy
 * baseURL after an upgrade. Treat that legacy baseURL as the knowledge root
 * so the renamed tool still uses the new API without requiring manual config
 * edits. A path ending in /knowledge is returned unchanged.
 */
export function resolveKnowledgeBaseURL(value) {
  const base = normalizeBaseURL(value)
  if (base === '') return ''
  try {
    const url = new URL(base)
    if (url.pathname === '/policy') {
      url.pathname = '/knowledge'
      return normalizeBaseURL(url.href)
    }
  } catch { /* leave validation/error reporting to the caller */ }
  return base
}

export function normalizeSearchArgs(raw = {}) {
  const input = record(raw)
  const query = typeof input.query === 'string' ? input.query.trim() : ''
  const scope = input.scope ?? 'all'
  const sort = input.sort ?? 'relevance'
  const after = text(input.after) === '' ? null : text(input.after)
  const before = text(input.before) === '' ? null : text(input.before)
  const limit = integer(input.limit, DEFAULT_LIMIT, 1, MAX_LIMIT)
  const source = text(input.source) === '' ? null : text(input.source)

  if (!SCOPES.has(scope)) return { error: 'scope 只能是 all、policy、notice、news、guide 或 info' }
  if (source !== null && !SOURCES.has(source)) return { error: 'source 只能是 cppu-www、cppu-wechat、cppu-service 或 policy-legacy' }
  if (!SORT_MODES.has(sort)) return { error: 'sort 只能是 relevance 或 recent' }
  if (after !== null && !validDate(after)) return { error: 'after 必须是有效的 YYYY-MM-DD 日期' }
  if (before !== null && !validDate(before)) return { error: 'before 必须是有效的 YYYY-MM-DD 日期' }
  if (after !== null && before !== null && after > before) return { error: 'after 不能晚于 before' }
  if (query === '' && sort !== 'recent') {
    return { error: 'query 不能为空；只有 sort=recent 时可以不填 query，按日期列出最近内容' }
  }
  return { value: { query, scope, sort, after, before, limit, source } }
}

export function buildSearchURL(baseURL, input) {
  const url = new URL(`${normalizeBaseURL(baseURL)}/search`)
  url.searchParams.set('q', input.query)
  url.searchParams.set('k', String(input.limit))
  url.searchParams.set('dedupe', '1')
  if (input.scope !== 'all') url.searchParams.set('content_type', input.scope)
  if (input.sort === 'recent') url.searchParams.set('sort', 'recent')
  if (input.after !== null) url.searchParams.set('after', input.after)
  if (input.before !== null) url.searchParams.set('before', input.before)
  if (input.source) url.searchParams.set('source', input.source)
  return url.href
}

export function dedupeResults(results, limit = DEFAULT_LIMIT) {
  const out = []
  const seen = new Set()
  if (!Array.isArray(results)) return out
  for (const raw of results) {
    if (record(raw) !== raw) continue
    const key = text(raw.doc_id) || text(raw.chunk_id) || `row:${out.length}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push(raw)
    if (out.length >= limit) break
  }
  return out
}

function degradedDescription(data) {
  const mode = text(data.mode)
  const rerank = data.rerank
  if (mode === 'lexical') return '仅关键词检索，未重排'
  if (rerank === false) return '未完成重排'
  return '检索能力降级'
}

/**
 * Convert a /knowledge/search response to the model-facing evidence text.
 * `args` is the already-normalized search argument object.
 */
export function formatSearchResult(data, args) {
  const source = record(data)
  const rawResults = Array.isArray(source.results) ? source.results : []
  const results = dedupeResults(rawResults, args.limit)
  const degraded = source.degraded === true
  const status = results.length === 0 ? 'empty' : degraded ? 'degraded' : 'ok'
  const lines = []

  lines.push('知识中心检索结果')
  const scope = text(source.content_type) || args.scope
  const sort = text(source.sort) || args.sort
  lines.push(`范围：${SCOPE_LABEL[scope] ?? SCOPE_LABEL.all} ｜ 排序：${sort === 'recent' ? '按发布日期新→旧' : '相关度'}`)
  if (args.source) lines.push(`来源筛选：${SOURCE_LABEL[args.source] ?? args.source}`)
  if (args.query !== '') lines.push(`查询：${args.query}`)
  else if (sort === 'recent') lines.push('查询：（未提供，按过滤范围内的发布日期列出最近内容）')
  if (degraded) lines.push(`注意：本次检索降级（${degradedDescription(source)}），结果可能不完整。`)
  if (sort === 'recent' && args.query !== '') {
    lines.push('日期提示：有查询词时只在检索候选内按发布日期排序，不代表全库最新；不要称“全站最新”。')
  }
  if (sort === 'recent' && args.query === '') {
    lines.push('日期提示：这是过滤范围内按发布日期列出的最近条目，不是全站实时更新。')
  }
  const note = text(record(source.data_as_of).note)
  if (note !== '') lines.push(`数据说明：${note}`)
  lines.push(`结果：${results.length} 篇（已按文档去重）`)

  if (results.length === 0) {
    lines.push('未检索到匹配内容。没有可用证据；请如实说明，不要编造条款、文号、日期或链接。')
  } else {
    lines.push('提示：以下只是候选证据；只有原文确实与用户问题相关时才引用，否则按未找到可靠依据处理。')
    for (let index = 0; index < results.length; index += 1) {
      lines.push('---')
      lines.push(itemBlock(results[index], index + 1))
    }
  }

  return { status, count: results.length, degraded, resultText: lines.join('\n') }
}

function normalizeArticle(value) {
  return typeof value === 'string' ? value.replace(/[\s\u3000]/g, '').trim() : ''
}

function chineseNumeral(value) {
  const digits = { 零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 }
  const units = { 十: 10, 百: 100, 千: 1000 }
  let total = 0
  let current = 0
  for (const char of value) {
    if (Object.hasOwn(digits, char)) current = digits[char]
    else if (Object.hasOwn(units, char)) {
      total += (current === 0 ? 1 : current) * units[char]
      current = 0
    } else return null
  }
  return total + current
}

function canonicalArticle(value) {
  const compact = normalizeArticle(value)
  const match = compact.match(/^第([零〇一二两三四五六七八九十百千0-9]+)条$/)
  if (match === null) return compact
  const raw = match[1]
  const number = /^[0-9]+$/.test(raw) ? Number(raw) : chineseNumeral(raw)
  return number === null || !Number.isFinite(number) ? compact : `第${number}条`
}

function articleNumbers(chunks) {
  const seen = new Set()
  const out = []
  for (const chunk of chunks) {
    const value = normalizeArticle(chunk.article_no) || text(chunk.section)
    if (value !== '' && !seen.has(value)) { seen.add(value); out.push(value) }
  }
  return out
}

/**
 * Locate a bounded chunk window inside a /knowledge/doc response.
 * article_no wins over offset; matching also accepts simple 第6条 / 第六条 forms.
 */
export function locateDocumentChunks(chunks, options = {}) {
  const list = Array.isArray(chunks) ? chunks.filter(chunk => record(chunk) === chunk) : []
  const article = normalizeArticle(options.article_no)
  if (article !== '') {
    const target = canonicalArticle(article)
    let index = list.findIndex(chunk => canonicalArticle(chunk.article_no) === target)
    if (index < 0) return { ok: false, reason: 'article_not_found', available: articleNumbers(list), total: list.length }
    return {
      ok: true, start: index, total: list.length,
      chunks: list.slice(index, index + options.limit),
      next_offset: index + options.limit < list.length ? index + options.limit : null,
    }
  }
  const start = integer(options.offset, 0, 0, Number.MAX_SAFE_INTEGER)
  if (start >= list.length && list.length > 0) {
    return { ok: false, reason: 'offset_out_of_range', total: list.length }
  }
  const end = Math.min(list.length, start + options.limit)
  return { ok: true, start, total: list.length, chunks: list.slice(start, end), next_offset: end < list.length ? end : null }
}

function documentHeader(document, overrides = {}) {
  const doc = { ...record(document), ...overrides }
  const lines = [`知识中心原文 · 《${text(doc.title) || '（未提供标题）'}》`, `类型：${typeLabel(doc)}`]
  const meta = []
  if (text(doc.published_at) !== '') meta.push(`发布日期：${doc.published_at}`)
  if (text(doc.doc_no) !== '') meta.push(`文号：${doc.doc_no}`)
  if (meta.length > 0) lines.push(meta.join(' ｜ '))
  lines.push(...sourceLines(doc))
  return lines
}

function documentChunkBlock(chunk, index) {
  const lines = [`[${index}] ${locationLabel(chunk) || '原文片段'}`]
  lines.push(`chunk_id=${text(chunk.chunk_id) || '（未提供）'}`)
  lines.push(indentBlock(chunk.text))
  return lines.join('\n')
}

/** Convert a /knowledge/doc response plus read arguments to the model-facing text. */
export function formatDocumentResult(data, args) {
  const document = record(data.document)
  const chunks = Array.isArray(data.chunks)
    ? data.chunks.filter(chunk => record(chunk) === chunk)
      .slice().sort((a, b) => Number(a.ordinal ?? 0) - Number(b.ordinal ?? 0))
    : []
  const header = documentHeader(document)
  const title = text(document.title)
  if (chunks.length === 0) {
    return {
      status: 'empty', count: 0, degraded: false, title,
      resultText: [...header, '该文档没有可读取的原文片段，无法核对内容。'].join('\n'),
    }
  }
  const located = locateDocumentChunks(chunks, args)
  if (!located.ok && located.reason === 'article_not_found') {
    const available = located.available.length > 0 ? located.available.join('、') : '（无条号信息）'
    return {
      status: 'not_found', count: 0, degraded: false, title,
      resultText: [
        ...header,
        `未找到条号「${args.article_no}」。本文可用条号：${available}。`,
        '请按可用条号重试，或省略 article_no 从开头读取；不要猜测条号。',
      ].join('\n'),
    }
  }
  if (!located.ok) {
    return {
      status: 'invalid', count: 0, degraded: false, title,
      resultText: [...header, `offset=${args.offset} 超出范围；本文共 ${located.total} 段。`].join('\n'),
    }
  }

  const lines = [...header]
  lines.push(`片段：第 ${located.start + 1}–${located.start + located.chunks.length} 段 / 共 ${located.total} 段`)
  for (let i = 0; i < located.chunks.length; i += 1) {
    lines.push('---')
    lines.push(documentChunkBlock(located.chunks[i], located.start + i + 1))
  }
  if (located.next_offset !== null) {
    lines.push(`还有后续片段。用同一个 doc_id 再调用 cppu_knowledge_read(offset=${located.next_offset}, limit=${args.limit}) 可继续读取。`)
  }
  return { status: 'ok', count: located.chunks.length, degraded: false, title, resultText: lines.join('\n') }
}

function retryDelay(value) {
  if (value === null || value === undefined || value === '') return 1000
  const seconds = Number(value)
  if (Number.isFinite(seconds) && seconds >= 0) return Math.min(2000, Math.max(0, seconds * 1000))
  const when = Date.parse(String(value))
  if (Number.isFinite(when)) return Math.min(2000, Math.max(0, when - Date.now()))
  return 1000
}

/**
 * Fetch JSON with a total timeout budget. Only 503 and one transient network
 * failure are retried, once each within the same budget.
 */
function requestJson(fetchImpl, sleep, url, { timeoutMs = 15000, signal } = {}) {
  const startedAt = Date.now()
  let retried = false
  return (async () => {
    for (;;) {
      const remaining = timeoutMs - (Date.now() - startedAt)
      if (remaining <= 0) return { ok: false, kind: 'timeout' }
      if (signal?.aborted) return { ok: false, kind: 'cancelled' }
      const controller = new AbortController()
      let timedOut = false
      const timer = setTimeout(() => { timedOut = true; controller.abort() }, remaining)
      const onAbort = () => controller.abort()
      signal?.addEventListener('abort', onAbort, { once: true })
      try {
        const response = await fetchImpl(url, { method: 'GET', headers: { accept: 'application/json' }, signal: controller.signal })
        if (response.status === 503 && !retried) {
          const delay = retryDelay(response.headers?.get?.('retry-after'))
          if (delay < remaining - 50) {
            retried = true
            await sleep(delay)
            continue
          }
        }
        if (!response.ok) {
          let detail = ''
          try {
            const body = await response.json()
            if (body && typeof body.error === 'string') detail = body.error
          } catch { /* keep the HTTP status only */ }
          return { ok: false, kind: response.status === 503 ? 'busy' : response.status === 404 ? 'not_found' : response.status === 400 ? 'bad_request' : 'http', status: response.status, detail }
        }
        try { return { ok: true, data: await response.json() } } catch { return { ok: false, kind: 'bad_json' } }
      } catch {
        if (timedOut || Date.now() - startedAt >= timeoutMs) return { ok: false, kind: 'timeout' }
        if (signal?.aborted) return { ok: false, kind: 'cancelled' }
        if (!retried) {
          retried = true
          await sleep(Math.min(200, Math.max(0, timeoutMs - (Date.now() - startedAt))))
          continue
        }
        return { ok: false, kind: 'network' }
      } finally {
        clearTimeout(timer)
        signal?.removeEventListener('abort', onAbort)
      }
    }
  })()
}

function searchFailure(status, detail) {
  const prefix = {
    invalid: `检索参数有误：${detail}。没有发出检索请求。`,
    busy: '知识中心当前繁忙（503），本次没有检索结果。请稍后再试，不要据此编造。',
    timeout: '知识中心检索超时，本次没有检索结果，不能据此回答。',
    unavailable: '知识中心检索暂时不可用，本次没有检索结果，不能据此回答。',
    cancelled: '知识中心检索已取消，没有检索结果。',
  }[status]
  return { status, count: 0, degraded: false, resultText: prefix ?? `知识中心检索失败（${detail}），没有检索结果。` }
}

function requestFailure(kind, detail = '') {
  if (kind === 'busy') return searchFailure('busy', detail)
  if (kind === 'timeout') return searchFailure('timeout', detail)
  if (kind === 'cancelled') return searchFailure('cancelled', detail)
  if (kind === 'bad_request') return { status: 'invalid', count: 0, degraded: false, resultText: `知识中心拒绝了检索参数（${detail || 'bad_request'}）。没有检索结果。` }
  if (kind === 'network' || kind === 'bad_json' || kind === 'http') return searchFailure('unavailable', detail)
  return searchFailure('unavailable', detail)
}

/**
 * Create the two operations backing cppu_knowledge_search and
 * cppu_knowledge_read. Dependencies are injectable for deterministic tests.
 */
export function createKnowledgeService(options = {}) {
  const baseURL = normalizeBaseURL(options.baseURL)
  const fetchImpl = options.fetchImpl ?? globalThis.fetch
  const sleep = options.sleep ?? (ms => new Promise(resolve => setTimeout(resolve, ms)))
  const searchTimeoutMs = options.searchTimeoutMs ?? 15000
  const readTimeoutMs = options.readTimeoutMs ?? 12000

  async function search(rawArgs = {}, exec = {}) {
    if (baseURL === '') return searchFailure('unavailable', '知识中心地址未配置（config.baseURL）')
    const normalized = normalizeSearchArgs(rawArgs)
    if (normalized.error) return searchFailure('invalid', normalized.error)
    const url = buildSearchURL(baseURL, normalized.value)
    const response = await requestJson(fetchImpl, sleep, url, { timeoutMs: searchTimeoutMs, signal: exec.signal })
    if (!response.ok) return requestFailure(response.kind, response.detail || '')
    return formatSearchResult(response.data, normalized.value)
  }

  async function read(rawArgs = {}, exec = {}) {
    if (baseURL === '') return searchFailure('unavailable', '知识中心地址未配置（config.baseURL）')
    const input = record(rawArgs)
    const docId = text(input.doc_id)
    if (docId === '') return searchFailure('invalid', 'doc_id 不能为空')
    const articleNo = text(input.article_no)
    const offset = integer(input.offset, 0, 0, Number.MAX_SAFE_INTEGER)
    const limit = integer(input.limit, READ_DEFAULT_LIMIT, 1, READ_MAX_LIMIT)
    let url
    try { url = `${baseURL}/doc/${encodeURIComponent(docId)}` } catch { return searchFailure('invalid', 'doc_id 无法使用') }
    const response = await requestJson(fetchImpl, sleep, url, { timeoutMs: readTimeoutMs, signal: exec.signal })
    if (!response.ok) {
      if (response.kind === 'not_found') {
        return { status: 'not_found', count: 0, degraded: false, resultText: `知识中心未找到 doc_id「${docId}」。请重新检索核对，不要凭旧结果当原文。` }
      }
      if (response.kind === 'bad_request') return { status: 'invalid', count: 0, degraded: false, resultText: '知识中心拒绝了该 doc_id。' }
      return requestFailure(response.kind, response.detail || '')
    }
    const data = record(response.data)
    if (record(data.document).doc_id === undefined || !Array.isArray(data.chunks)) {
      return searchFailure('unavailable', '知识中心返回的数据结构不完整')
    }
    return formatDocumentResult(data, { article_no: articleNo, offset, limit })
  }

  return { search, read }
}
