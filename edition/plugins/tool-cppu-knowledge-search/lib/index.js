import { defineTool } from '@deepseek-ai/dsh-tools'
import {
  createKnowledgeService, DEFAULT_LIMIT, MAX_LIMIT, READ_DEFAULT_LIMIT, READ_MAX_LIMIT, resolveKnowledgeBaseURL,
} from './knowledge.js'

export const name = 'tool-cppu-knowledge-search'
export const inject = ['tools']

const SCOPE_LABELS = { policy: '正式制度', notice: '通知公告', news: '官网新闻', guide: '办事指南', info: '官网信息' }

function clip(value, max = 36) {
  const text = typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : ''
  return text.length > max ? `${text.slice(0, max - 1)}…` : text
}

function searchCallTitle(args = {}) {
  const query = clip(args.query, 36)
  const label = SCOPE_LABELS[args.scope]
  if (args.sort === 'recent' && query === '') {
    return args.scope === 'notice' ? '查看最近通知'
      : args.scope === 'news' ? '查看最近新闻'
        : args.scope === 'policy' ? '查看最近制度' : '查看最近内容'
  }
  if (label) return `查找${label} · ${query}`
  return `检索知识中心 · ${query}`
}

function searchResultTitle(meta = {}) {
  if (meta.status === 'ok') return `知识中心 · ${meta.count ?? 0} 篇`
  if (meta.status === 'degraded') return `知识中心 · ${meta.count ?? 0} 篇（降级结果）`
  if (meta.status === 'empty') return '知识中心 · 未找到'
  if (meta.status === 'invalid') return '知识中心 · 参数有误'
  if (meta.status === 'busy') return '知识中心 · 暂时繁忙'
  if (meta.status === 'timeout') return '知识中心 · 超时'
  if (meta.status === 'cancelled') return '知识中心 · 已取消'
  return '知识中心 · 暂时不可用'
}

function readResultTitle(meta = {}) {
  if (meta.status === 'ok') return `知识中心原文 · ${clip(meta.title, 32) || '原文'}`
  if (meta.status === 'not_found') return '知识中心 · 未找到原文'
  if (meta.status === 'empty') return '知识中心 · 无原文片段'
  if (meta.status === 'invalid') return '知识中心原文 · 参数有误'
  if (meta.status === 'busy') return '知识中心 · 暂时繁忙'
  if (meta.status === 'timeout') return '知识中心 · 超时'
  if (meta.status === 'cancelled') return '知识中心 · 已取消'
  return '知识中心 · 暂时不可用'
}

export function apply(ctx, config = {}) {
  const baseURL = resolveKnowledgeBaseURL(
    config.baseURL || process.env.CPPU_KNOWLEDGE_SEARCH_URL || process.env.CPPU_POLICY_SEARCH_URL || '',
  )
  const service = createKnowledgeService({ baseURL })

  const output = {
    schema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        status: { type: 'string', required: true },
        count: { type: 'integer', required: true },
        degraded: { type: 'boolean', required: true },
        resultText: { type: 'string', required: true },
        title: { type: 'string' },
      },
    },
    render: (_args, value) => [{ type: 'text', text: value.resultText }],
  }

  ctx.tools.register(defineTool({
    name: 'cppu_knowledge_search',
    description:
      '检索 CPPU 知识中心：正式制度、通知公告、官网新闻、学校官方微信公众号文章、学校官网信息、一网通办办事指南、招生简章、招聘、报名等公开信息。返回原文片段、条款号、文号、发布日期、发文单位及可点来源。回答学校规定、政策、办事流程，或学校通知公告、活动、会议、官网新闻、官微文章、招生简章、招聘、报名，以及“怎么办/要什么材料/到哪办”等办事指南时，先调用本工具；不要凭记忆回答校内信息。',
    parameters: {
      query: {
        type: 'string',
        description: '核心检索词，保留专有名词、身份和动作（如「本科生 住院 请假」「科研项目 经费 报销」）。一般必填；sort=recent 时可为空，按过滤范围列出最近内容。',
      },
      scope: {
        type: 'string',
        enum: ['all', 'policy', 'notice', 'news', 'guide', 'info'],
        description: '检索范围：all 全部（默认）、policy 正式制度、notice 通知公告、news 官网新闻与官方微信公众号文章、guide 一网通办办事指南（办事流程/材料）、info 官网信息。不确定先用 all。',
      },
      source: {
        type: 'string',
        enum: ['cppu-www', 'cppu-wechat', 'cppu-service', 'policy-legacy'],
        description: '可选来源筛选：cppu-www 学校官网；cppu-wechat 学校官方微信公众号（内容仍属 news，不是制度依据）；cppu-service 一网通办指南；policy-legacy 正式制度库。仅在用户明确限定官网/官微时填（如「官网新闻」配 scope=news,source=cppu-www）。',
      },
      sort: {
        type: 'string',
        enum: ['relevance', 'recent'],
        description: '排序：relevance 相关度（默认）；recent 按发布日期新→旧，仅当用户明确问「最新/最近」或要列近期内容时使用。有 query 时只在检索候选内按日期排序。',
      },
      after: {
        type: 'string',
        description: '只看该日期及之后发布的内容，YYYY-MM-DD，含边界；只在用户给出明确时间范围时填写。',
      },
      before: {
        type: 'string',
        description: '只看该日期及之前发布的内容，YYYY-MM-DD，含边界。',
      },
      limit: {
        type: 'integer',
        description: `最多返回多少篇不同文档；默认 ${DEFAULT_LIMIT}，最大 ${MAX_LIMIT}。`,
      },
    },
    output: {
      ...output,
      presentationMeta: (_args, value) => ({ kind: 'search', status: value.status, count: value.count }),
    },
    async execute(args, exec) {
      return service.search(args, exec ?? {})
    },
    presentCall: (args) => ({ card: 'generic', title: searchCallTitle(args), kind: 'execute' }),
    presentResult: (_args, result) => result.isError
      ? undefined
      : { card: 'generic', title: searchResultTitle(result.meta) },
  }))

  ctx.tools.register(defineTool({
    name: 'cppu_knowledge_read',
    description:
      '读取知识中心某篇文档的元数据，并按条号或偏移查看原文片段；用于核对关键条款、阅读摘要或回答「那第 X 条呢」之类的追问。doc_id 必须来自 cppu_knowledge_search 的结果。',
    parameters: {
      doc_id: {
        type: 'string',
        required: true,
        description: '检索结果中的 doc_id，如 policy:10-12 或 web:info-1044-7161-htm。',
      },
      article_no: {
        type: 'string',
        description: '可选条号，如 第十四条；提供时定位该条（忽略 offset）。应与检索结果中的条号一致。',
      },
      offset: {
        type: 'integer',
        description: '没有 article_no 时，从 0 起的片段序号开始读数；默认 0。用返回的 next_offset 继续。',
      },
      limit: {
        type: 'integer',
        description: `本次最多返回的片段数；默认 ${READ_DEFAULT_LIMIT}，最大 ${READ_MAX_LIMIT}。`,
      },
    },
    output: {
      ...output,
      presentationMeta: (_args, value) => ({ kind: 'read', status: value.status, count: value.count, title: value.title ?? '' }),
    },
    async execute(args, exec) {
      return service.read(args, exec ?? {})
    },
    presentCall: (args) => ({
      card: 'generic',
      title: args.article_no ? `核对原文 · ${clip(args.article_no, 20)}` : `查看知识中心原文 · ${clip(args.doc_id, 28)}`,
      kind: 'execute',
    }),
    presentResult: (_args, result) => result.isError
      ? undefined
      : { card: 'generic', title: readResultTitle(result.meta) },
  }))
}
