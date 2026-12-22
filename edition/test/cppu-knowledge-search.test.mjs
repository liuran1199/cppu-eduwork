import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

import {
  buildSearchURL, createKnowledgeService, formatDocumentResult, formatSearchResult,
  locateDocumentChunks, normalizeSearchArgs, resolveKnowledgeBaseURL,
} from '../plugins/tool-cppu-knowledge-search/lib/knowledge.js'

const policyURL = 'https://wx.cppu.edu.cn/wxcls/#/clslist?module=guide&clscode=gdecls&clsid=guide&appid=3201'

const policy = {
  chunk_id: 'chunk-policy-14', doc_id: 'policy:10-12', title: '请销假管理办法（试行）',
  article_no: '第十四条', section: '', text: '第十四条 学生因病需要住院的，应当办理请假手续。',
  doc_no: '警大〔2020〕71号', published_at: '2020-06-01', url: policyURL,
  source_id: 'policy-legacy', category: '10', content_type: 'policy', validity: 'current',
  metadata: { source_pdf: '10 干部及师资队伍建设相关管理规定.pdf', source_page: 56 },
  rerank_score: 0.991234, score: 0.99,
}
const notice = {
  chunk_id: 'chunk-notice', doc_id: 'web:info-1044-7161-htm',
  title: '关于接收2027年春季学期来校进修教师报名申请的通知',
  article_no: '', section: '前言', text: '现就接收2027年春季学期来校进修教师报名申请有关事项通知如下：',
  doc_no: '', published_at: '2026-12-02', url: 'https://www.cppu.edu.cn/info/1044/7161.htm',
  source_id: 'cppu-www', category: '通知公告', content_type: 'notice', validity: '',
  metadata: { column: '通知公告', unit: '教务处' },
}
const news = {
  chunk_id: 'chunk-news', doc_id: 'web:info-1041-7224-htm',
  title: '警察大学召开首批青年英才培育工作动员部署会', article_no: '', section: '前言',
  text: '12月18日，警察大学召开首批青年英才培育工作动员部署会。', doc_no: '',
  published_at: '2026-12-18', url: 'https://www.cppu.edu.cn/info/1041/7224.htm',
  source_id: 'cppu-www', category: '警大要闻', content_type: 'news', validity: '',
  metadata: { column: '警大要闻', unit: '科研处' },
}
const guide = {
  chunk_id: 'guide-chunk', doc_id: 'guide:176', title: '访客进校申请', article_no: '', section: '',
  text: '访客进校申请流程：由接待单位提交申请并经审批。',
  doc_no: '', published_at: '', url: 'https://service.cppu.edu.cn/fe/taskCenter/matterApplication?app_id=176&platform_id=23',
  source_id: 'cppu-service', category: '校园安全', content_type: 'guide', validity: '',
  metadata: {
    department: '警令保卫处', service_type: '流程事项', audience: '访客', exported_at: '2026-10-15',
    requires_login: true, access_note: '需登录学校统一身份认证后访问；服务对象、流程与材料以平台当前页面为准。',
    original_url: 'https://service.cppu.edu.cn/fe/taskCenter/matterApplication?app_id=176&platform_id=23',
  },
}
const wechat = {
  chunk_id: 'wechat-chunk', doc_id: 'wechat:slug-TestArticle', title: '警大官微推文',
  article_no: '', section: '', text: '学校官方微信公众号发布的校园活动报道。',
  doc_no: '', published_at: '2026-12-20', url: 'https://mp.weixin.qq.com/s/TestArticle',
  source_id: 'cppu-wechat', category: '官方微信公众号', content_type: 'news', validity: '',
  metadata: {
    account: '中国人民警察大学',
    access_note: '公开的学校官方微信公众号文章；内容属官方宣传信息，不是制度、通知或办事依据，以微信原文为准。',
  },
}
const dataAsOf = {
  website_latest_published_at: '2026-12-18', policy_validity_confirmed_at: '2026-12-21',
  policy_count: 186,
  note: '官网内容为截至 2026-12-18 的静态快照；制度 186 篇于 2026-12-21 确认为现行有效。',
}
const searchArgs = { query: '住院 请假', scope: 'policy', sort: 'relevance', after: null, before: null, limit: 6, source: null }
const searchData = (results, extra = {}) => ({
  query: searchArgs.query, mode: 'hybrid', rerank: true, dedupe: true, sort: 'relevance',
  source: null, content_type: 'policy', after: null, before: null, data_as_of: dataAsOf,
  degraded: false, count: results.length, results, ...extra,
})

test('normalizeSearchArgs validates scope, sort and dates; recent may list without a query', () => {
  assert.deepEqual(normalizeSearchArgs({ query: '  本科生 请假  ' }), {
    value: { query: '本科生 请假', scope: 'all', sort: 'relevance', after: null, before: null, limit: 6, source: null },
  })
  assert.equal(normalizeSearchArgs({ query: 'x', limit: 99 }).value.limit, 10)
  assert.equal(normalizeSearchArgs({ query: 'x', limit: 0 }).value.limit, 1)
  assert.ok(normalizeSearchArgs({ query: '', sort: 'relevance' }).error)
  assert.ok(normalizeSearchArgs({ query: '', sort: 'recent' }).value)
  assert.ok(normalizeSearchArgs({ query: 'x', scope: 'source_type' }).error)
  assert.ok(normalizeSearchArgs({ query: 'x', sort: 'newest' }).error)
  assert.ok(normalizeSearchArgs({ query: 'x', after: '2026-02-30' }).error)
  assert.ok(normalizeSearchArgs({ query: 'x', after: '2026-12-02', before: '2026-12-01' }).error)
  assert.ok(normalizeSearchArgs({ query: 'x', source: 'not-a-source' }).error)
})

test('buildSearchURL maps tool args to the verified knowledge-center contract', () => {
  const url = new URL(buildSearchURL('https://jdwork.cppu.edu.cn/knowledge/', {
    ...searchArgs, query: '本科生 请假', scope: 'policy', sort: 'recent',
    after: '2026-12-01', before: '2026-12-31', limit: 3,
  }))
  assert.equal(url.pathname, '/knowledge/search')
  assert.equal(url.searchParams.get('q'), '本科生 请假')
  assert.equal(url.searchParams.get('k'), '3')
  assert.equal(url.searchParams.get('dedupe'), '1')
  assert.equal(url.searchParams.get('content_type'), 'policy')
  assert.equal(url.searchParams.get('sort'), 'recent')
  assert.equal(url.searchParams.get('after'), '2026-12-01')
  assert.equal(url.searchParams.get('before'), '2026-12-31')

  const plain = new URL(buildSearchURL('https://a.test/knowledge', { ...searchArgs, scope: 'all', query: 'x' }))
  assert.equal(plain.searchParams.has('content_type'), false)
  assert.equal(plain.searchParams.has('sort'), false)
  assert.equal(plain.searchParams.get('q'), 'x')
})

test('legacy /policy baseURL from persisted .17 config is narrowly remapped to /knowledge', () => {
  assert.equal(resolveKnowledgeBaseURL('https://jdwork.cppu.edu.cn/policy'), 'https://jdwork.cppu.edu.cn/knowledge')
  assert.equal(resolveKnowledgeBaseURL('https://ai.cppu.edu.cn/policy/'), 'https://ai.cppu.edu.cn/knowledge')
  assert.equal(resolveKnowledgeBaseURL('https://jdwork.cppu.edu.cn/knowledge'), 'https://jdwork.cppu.edu.cn/knowledge')
  assert.equal(resolveKnowledgeBaseURL('https://example.test/custom-policy'), 'https://example.test/custom-policy')
  assert.equal(resolveKnowledgeBaseURL('https://example.test/policy/v2'), 'https://example.test/policy/v2')
  assert.equal(resolveKnowledgeBaseURL(''), '')
})

test('search result text separates policy, notice and news and keeps citation fields', () => {
  const out = formatSearchResult(searchData([policy, notice, news], { content_type: 'all' }), searchArgs)
  assert.equal(out.status, 'ok')
  assert.equal(out.count, 3)
  assert.match(out.resultText, /类型：正式制度（现行有效）/)
  assert.match(out.resultText, /发布日期：2020-06-01/)
  assert.match(out.resultText, /文号：警大〔2020〕71号/)
  assert.match(out.resultText, /命中位置：第十四条/)
  assert.match(out.resultText, /来源：学校规章制度原文入口/)
  assert.match(out.resultText, /需微信或企业微信授权；栏目入口，不是单篇原文链接/)
  assert.match(out.resultText, /出处：.*\.pdf，第56页/)
  assert.match(out.resultText, /类型：通知公告（非现行制度，不能作为制度依据）/)
  assert.match(out.resultText, /发布单位：教务处/)
  assert.match(out.resultText, /原文链接：https:\/\/www\.cppu\.edu\.cn\/info\/1044\/7161\.htm/)
  assert.match(out.resultText, /类型：官网新闻（非现行制度，不能作为制度依据）/)
  assert.match(out.resultText, /发布单位：科研处/)
  assert.match(out.resultText, /数据说明：官网内容为截至 2026-12-18 的静态快照/)
  assert.doesNotMatch(out.resultText, /0\.991234|rerank_score|\brrf\b/)
})

test('guide and info scopes are accepted and rendered with login/no-regulation boundaries', () => {
  assert.equal(normalizeSearchArgs({ query: '访客进校', scope: 'guide' }).value.scope, 'guide')
  assert.equal(normalizeSearchArgs({ query: '学校简介', scope: 'info' }).value.scope, 'info')
  const guideUrl = new URL(buildSearchURL('https://jdwork.cppu.edu.cn/knowledge', {
    ...searchArgs, query: '访客进校', scope: 'guide',
  }))
  assert.equal(guideUrl.searchParams.get('content_type'), 'guide')
  const out = formatSearchResult(searchData([guide], { content_type: 'guide' }), {
    ...searchArgs, query: '访客进校', scope: 'guide',
  })
  assert.match(out.resultText, /类型：一网通办办事指南（需登录统一身份认证，不能作为制度条文）/)
  assert.match(out.resultText, /办理单位：警令保卫处/)
  assert.match(out.resultText, /事项类型：流程事项/)
  assert.match(out.resultText, /适用对象：访客/)
  assert.match(out.resultText, /指南来源：一网通办办事指南（2026-10-15 导出快照）/)
  assert.match(out.resultText, /知识中心不代登录、不读取登录后页面/)
  assert.match(out.resultText, /官方直达链接（需登录）：https:\/\/service\.cppu\.edu\.cn/)

  const noLink = formatSearchResult(searchData([{ ...guide, url: '' }], { content_type: 'guide' }), {
    ...searchArgs, query: '人像照片采集', scope: 'guide',
  })
  assert.match(noLink.resultText, /该事项暂无可用的官方直达链接/)
  assert.equal(noLink.resultText.includes('matterApplication'), false)

  const infoOut = formatSearchResult(searchData([{ ...guide, doc_id: 'web:info-intro', content_type: 'info', title: '学校简介' }], { content_type: 'info' }), {
    ...searchArgs, query: '学校简介', scope: 'info',
  })
  assert.match(infoOut.resultText, /类型：官网信息（非制度依据）/)
})

test('official WeChat news is labeled as official publicity, not website news or regulation, and source filter is passed', () => {
  const normalized = normalizeSearchArgs({ query: '', scope: 'news', sort: 'recent', source: 'cppu-wechat' })
  assert.equal(normalized.value.source, 'cppu-wechat')
  const url = new URL(buildSearchURL('https://jdwork.cppu.edu.cn/knowledge', normalized.value))
  assert.equal(url.searchParams.get('content_type'), 'news')
  assert.equal(url.searchParams.get('source'), 'cppu-wechat')
  const out = formatSearchResult(searchData([wechat], { content_type: 'news' }), normalized.value)
  assert.match(out.resultText, /类型：学校官微（官方宣传信息，非现行制度，不能作为制度依据）/)
  assert.match(out.resultText, /来源：官方微信公众号「中国人民警察大学」/)
  assert.match(out.resultText, /微信原文链接：https:\/\/mp\.weixin\.qq\.com\/s\/TestArticle/)
  assert.match(out.resultText, /官方宣传信息，不是制度、通知或办事依据/)
  assert.match(out.resultText, /来源筛选：学校官方微信公众号/)
  assert.doesNotMatch(out.resultText, /类型：官网新闻/)
  const website = formatSearchResult(searchData([news], { content_type: 'news' }), {
    ...searchArgs, query: '', scope: 'news', sort: 'recent', source: 'cppu-www',
  })
  assert.match(website.resultText, /来源筛选：学校官网/)
  assert.match(website.resultText, /类型：官网新闻/)
})

test('search dedupes by doc_id, keeps order and reports degraded separately', () => {
  const duplicate = { ...policy, chunk_id: 'chunk-policy-15', article_no: '第十五条', text: '第二条重复片段' }
  const deduped = formatSearchResult(searchData([policy, duplicate, notice]), { ...searchArgs, limit: 10 })
  assert.equal(deduped.count, 2)
  assert.equal(deduped.resultText.includes('第二条重复片段'), false)
  assert.equal(deduped.resultText.includes('请销假管理办法（试行）'), true)

  const degraded = formatSearchResult(searchData([policy], { degraded: true, mode: 'lexical', rerank: false }), searchArgs)
  assert.equal(degraded.status, 'degraded')
  assert.equal(degraded.degraded, true)
  assert.match(degraded.resultText, /本次检索降级（仅关键词检索，未重排），结果可能不完整/)
  assert.equal(degraded.resultText.includes('正常检索'), false)
})

test('empty results and recency-only searches get honest, bounded wording', () => {
  const empty = formatSearchResult(searchData([], { count: 0 }), searchArgs)
  assert.equal(empty.status, 'empty')
  assert.equal(empty.count, 0)
  assert.match(empty.resultText, /未检索到匹配内容。没有可用证据/)

  const recent = { ...searchArgs, query: '', sort: 'recent' }
  const recentOut = formatSearchResult(searchData([news], {
    query: '', sort: 'recent', mode: 'recent', rerank: false, content_type: 'news',
    count: 1, results: [news],
  }), recent)
  assert.equal(recentOut.status, 'ok')
  assert.equal(recentOut.degraded, false)
  assert.match(recentOut.resultText, /查询：（未提供，按过滤范围内的发布日期列出最近内容）/)
  assert.match(recentOut.resultText, /按发布日期新→旧/)
  assert.doesNotMatch(recentOut.resultText, /本次检索降级/)

  const recentQuery = formatSearchResult(searchData([news], {
    sort: 'recent', mode: 'hybrid', rerank: true, content_type: 'news', query: '学校新闻',
  }), { ...searchArgs, query: '学校新闻', sort: 'recent', scope: 'news' })
  assert.match(recentQuery.resultText, /有查询词时只在检索候选内按发布日期排序，不代表全库最新/)
})

test('document chunk lookup handles Chinese/Arabic article numbers, paging and missing articles', () => {
  const chunks = Array.from({ length: 8 }, (_, i) => ({
    chunk_id: `chunk-${i + 1}`, ordinal: i + 1, article_no: `第${['一', '二', '三', '四', '五', '六', '七', '八'][i]}条`,
    section: '', text: `这是第${i + 1}条正文`,
  }))
  const found = locateDocumentChunks(chunks, { article_no: '第6条', offset: 0, limit: 2 })
  assert.equal(found.ok, true)
  assert.equal(found.start, 5)
  assert.equal(found.chunks[0].article_no, '第六条')
  assert.equal(found.chunks[1].article_no, '第七条')
  assert.equal(found.next_offset, 7)
  const missing = locateDocumentChunks(chunks, { article_no: '第九条', offset: 0, limit: 2 })
  assert.equal(missing.ok, false)
  assert.equal(missing.reason, 'article_not_found')
  assert.match(missing.available.join(','), /第一条/)
  const paged = locateDocumentChunks(chunks, { article_no: '', offset: 2, limit: 2 })
  assert.equal(paged.start, 2)
  assert.equal(paged.next_offset, 4)
  assert.equal(locateDocumentChunks(chunks, { article_no: '', offset: 99, limit: 2 }).reason, 'offset_out_of_range')
})

test('read result carries type, date, doc metadata and continues with next_offset', () => {
  const chunks = Array.from({ length: 8 }, (_, i) => ({
    chunk_id: `chunk-${i + 1}`, ordinal: i + 1, article_no: `第${['一', '二', '三', '四', '五', '六', '七', '八'][i]}条`,
    section: '', text: `这是第${i + 1}条正文`,
  }))
  const document = { ...policy, doc_id: 'policy:10-12', metadata: policy.metadata }
  const out = formatDocumentResult({ document, chunks }, { article_no: '第六条', offset: 0, limit: 2 })
  assert.equal(out.status, 'ok')
  assert.equal(out.title, '请销假管理办法（试行）')
  assert.match(out.resultText, /类型：正式制度（现行有效）/)
  assert.match(out.resultText, /发布日期：2020-06-01/)
  assert.match(out.resultText, /来源：学校规章制度原文入口/)
  assert.match(out.resultText, /第六条/)
  assert.match(out.resultText, /第七条/)
  assert.match(out.resultText, /offset=7, limit=2/)
  assert.equal(out.resultText.includes('这是第1条正文'), false)
  const missing = formatDocumentResult({ document, chunks }, { article_no: '第九条', offset: 0, limit: 2 })
  assert.equal(missing.status, 'not_found')
  assert.match(missing.resultText, /本文可用条号：第一条、第二条/)
})

const response = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', ...headers },
})

test('service retries a 503 once within budget and returns results on success', async () => {
  let calls = 0
  const sleeps = []
  const urls = []
  const service = createKnowledgeService({
    baseURL: 'https://jdwork.cppu.edu.cn/knowledge',
    sleep: async ms => { sleeps.push(ms) },
    fetchImpl: async (url, init) => {
      calls += 1
      urls.push(String(url))
      assert.equal(init.method, 'GET')
      return calls === 1
        ? response({ error: 'server_busy' }, 503, { 'retry-after': '1' })
        : response(searchData([policy]))
    },
  })
  const result = await service.search({ query: '住院 请假', scope: 'policy' })
  assert.equal(result.status, 'ok')
  assert.equal(calls, 2)
  assert.deepEqual(sleeps, [1000])
  assert.match(urls[0], /dedupe=1/)
  assert.match(urls[0], /content_type=policy/)
})

test('service gives honest busy/timeout/unavailable outcomes and does not hang', async () => {
  let calls = 0
  const service = createKnowledgeService({
    baseURL: 'https://jdwork.cppu.edu.cn/knowledge', sleep: async () => {},
    fetchImpl: async () => { calls += 1; return response({ error: 'server_busy' }, 503, { 'retry-after': '1' }) },
  })
  const busy = await service.search({ query: 'x' })
  assert.equal(calls, 2)
  assert.equal(busy.status, 'busy')
  assert.match(busy.resultText, /当前繁忙（503）/)
  assert.equal(busy.resultText.includes('没有检索结果'), true)

  const timeout = await createKnowledgeService({
    baseURL: 'https://jdwork.cppu.edu.cn/knowledge', searchTimeoutMs: 25,
    fetchImpl: (_url, init) => new Promise((_resolve, reject) => {
      init.signal.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))
    }),
  }).search({ query: 'x' })
  assert.equal(timeout.status, 'timeout')
  assert.match(timeout.resultText, /超时/)
})

test('service validates empty query before calling fetch and propagates 404 as not_found for read', async () => {
  let used = 0
  const service = createKnowledgeService({
    baseURL: 'https://jdwork.cppu.edu.cn/knowledge',
    fetchImpl: async () => { used += 1; return response({ error: 'not_found' }, 404) },
  })
  const invalid = await service.search({ query: '', sort: 'relevance' })
  assert.equal(invalid.status, 'invalid')
  assert.equal(used, 0)
  const missing = await service.read({ doc_id: 'policy:nope' })
  assert.equal(missing.status, 'not_found')
  assert.equal(used, 1)
})

test('edition distribution keeps the legacy plugin id for existing config while loading only new tools', async () => {
  const distribution = JSON.parse(await readFile(new URL('../distribution.json', import.meta.url), 'utf8'))
  const plugin = distribution.plugins.find(item => item.id === 'cppu-policy-search')
  assert.ok(plugin)
  assert.equal(plugin.source, 'edition/plugins/tool-cppu-knowledge-search')
  assert.equal(plugin.name, '@cppu/dsh-tool-knowledge-search')
  assert.equal(plugin.config.baseURL, 'https://jdwork.cppu.edu.cn/knowledge')
  assert.equal(distribution.plugins.some(item => item.id === 'cppu-knowledge-search'), false)
  const skill = distribution.skills.find(item => item.name === 'cppu-knowledge-search')
  assert.ok(skill)
  assert.equal(skill.source, 'edition/skills/cppu-knowledge-search')
  assert.equal(distribution.skills.some(item => item.name === 'policy-search'), false)
  const desktopConfig = await readFile(new URL('../desktop/eduwork.jsonc', import.meta.url), 'utf8')
  assert.match(desktopConfig, /"cppu-policy-search": \{\s*"baseURL": "https:\/\/jdwork\.cppu\.edu\.cn\/knowledge"/)
  assert.equal(desktopConfig.includes('"cppu-knowledge-search": {'), false)
  const skillText = await readFile(new URL('../skills/cppu-knowledge-search/SKILL.md', import.meta.url), 'utf8')
  assert.match(skillText, /可点击的 Markdown 链接/)
  assert.match(skillText, /火星殖民地招生简章/)
  assert.match(skillText, /^description:.*招生简章/m)
  assert.match(skillText, /一网通办办事指南/)
  assert.match(skillText, /学校官方微信公众号文章/)
})
