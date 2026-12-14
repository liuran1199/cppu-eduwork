import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'tool-cppu-policy-search'
export const inject = ['tools']

const CATEGORY_HINT = '01 学校重要文件 02 党建 03 学术组织 04 学科/研究生 05 本科教育 06 继续教育 07 教学保障 08 科研 09 信息化 10 干部师资 11 学生工作 12 合作办学 13 校园文化 14 财务后勤 15 行政/安全'

function resolveBase(config) {
  return (config.baseURL || process.env.CPPU_POLICY_SEARCH_URL || '').replace(/\/+$/, '')
}

function formatResults(results) {
  const out = []
  for (const r of results) {
    const meta = [r.docNo, r.date, `分册${r.category}`].filter(Boolean).join(' · ')
    const src = r.source ? `\n  出处：${r.source} 第${r.page}页` : ''
    out.push(`- [${r.id}] ${r.title}（${meta}）${src}\n  ${r.snippet}`)
  }
  return out.join('\n')
}

export function apply(ctx, config = {}) {
  const base = resolveBase(config)

  ctx.tools.register(defineTool({
    name: 'cppu_policy_search',
    description:
      '检索 CPPU（CPPU）校内规章制度与办事指南库，返回相关文件的标题、文号、发布日期、分册和命中片段。回答学校制度、政策、办事流程、规定等问题时先调用本工具，不要凭记忆编造条款。',
    parameters: {
      query: { type: 'string', required: true, description: '检索关键词，尽量具体，如「本科生请假流程」「科研经费报销」「教室借用」' },
      category: { type: 'string', description: `可选分册编号。${CATEGORY_HINT}` },
      limit: { type: 'integer', description: '返回条数，默认 8，最大 20' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          query: { type: 'string', required: true },
          resultsText: { type: 'string', required: true },
        },
      },
      render: (_args, value) => [{
        type: 'text',
        text: `<cppu_policy_search_results query=${JSON.stringify(value.query)}>\n${value.resultsText}\n</cppu_policy_search_results>`,
      }],
    },
    async execute(args) {
      if (!base) return { query: args.query, resultsText: '制度检索服务地址未配置（在 config 中设置 cppu-policy-search.baseURL 或环境变量 CPPU_POLICY_SEARCH_URL）。' }
      try {
        const url = new URL(`${base}/search`)
        url.searchParams.set('q', String(args.query || ''))
        if (args.category) url.searchParams.set('category', String(args.category))
        url.searchParams.set('limit', String(Math.min(args.limit || 8, 20)))
        const res = await fetch(url)
        if (!res.ok) return { query: args.query, resultsText: `检索服务返回 ${res.status}` }
        const data = await res.json()
        const results = (data.results || []).map((r) => ({
          id: r.id, title: r.title, docNo: r.docNo || '', date: r.date || '', category: r.category,
          source: r.source || '', page: r.page || '', snippet: r.snippet || '',
        }))
        return { query: data.query || args.query, resultsText: results.length ? formatResults(results) : '未检索到相关制度。' }
      } catch (err) {
        return { query: args.query, resultsText: `检索服务不可用：${err.message}` }
      }
    },
    presentCall: (args) => ({ card: 'generic', title: `检索制度 · ${args.query ?? ''}`, kind: 'execute' }),
    presentResult: (_args, result) => (result.isError ? undefined : { card: 'generic', title: '制度检索结果' }),
  }))

  ctx.tools.register(defineTool({
    name: 'cppu_policy_read',
    description: '读取某份 CPPU 制度的完整正文。cppu_policy_search 返回结果对应的 id 可用于本工具。',
    parameters: {
      id: { type: 'string', required: true, description: '制度文件 id，如 05-01' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          title: { type: 'string', required: true },
          docNo: { type: 'string' },
          date: { type: 'string' },
          body: { type: 'string', required: true },
        },
      },
      render: (_args, value) => [{
        type: 'text',
        text: `<cppu_policy_doc title=${JSON.stringify(value.title)} docNo=${JSON.stringify(value.docNo || '')}>\n${value.body}\n</cppu_policy_doc>`,
      }],
    },
    async execute(args) {
      if (!base) return { title: args.id, docNo: '', date: '', body: '制度检索服务地址未配置。' }
      try {
        const res = await fetch(`${base}/doc/${encodeURIComponent(args.id)}`)
        if (!res.ok) return { title: args.id, docNo: '', date: '', body: `未找到 ${args.id}` }
        const d = await res.json()
        return { title: d.title, docNo: d.docNo || '', date: d.date || '', body: d.body }
      } catch (err) {
        return { title: args.id, docNo: '', date: '', body: `读取失败：${err.message}` }
      }
    },
    presentCall: (args) => ({ card: 'generic', title: `读制度 · ${args.id ?? ''}`, kind: 'execute' }),
    presentResult: (_args, result) => (result.isError ? undefined : { card: 'generic', title: '制度正文' }),
  }))
}
