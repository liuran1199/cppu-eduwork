import { defineTool } from '@deepseek-ai/dsh-tools'
import z from '@deepseek-ai/schemastery'

export const name = 'tool-cppu-data-query'
export const inject = ['tools', 'settings']


// volatile settings 表单字段：dsh-settings 会为 profile entry 的 volatile Config 生成命名空间
// （entry id = cppu-data-query），客户端用 configForms.get('cppu-data-query') 读取。
export const Config = z.object({
  oidcProfileId: z.string().default('cppu-ai'),
  gatewayUrl: z.string().default(''),
  ready: z.boolean().default(false).volatile(),
  usedPoints: z.number().default(0).volatile(),
  effectiveLimit: z.number().default(0).volatile(),
  remainingPoints: z.number().default(0).volatile(),
  usedTokens: z.number().default(0).volatile(),
  period: z.string().default('').volatile(),
  resetAt: z.string().default('').volatile(),
  updatedAt: z.string().default('').volatile(),
})

export async function apply(ctx, config = {}) {
  const oidcProfileId = config.oidcProfileId || 'cppu-ai'
  const gatewayUrl = (config.gatewayUrl || '').replace(/\/+$/, '')

  ctx.tools.register(defineTool({
    name: 'cppu_data_query',
    description:
      '查询校内数据（带当前登录身份，经数据网关鉴权）。仅读本人数据（身份取自统一认证登录，不由参数传入），以原系统为准。' +
      '一网通办 domain="onestop"：tool=my_affairs 我的申请/办件（可用 args: status/q/limit/offset）；my_affair_detail 办件详情+审批轨迹（id 或 q 传办件号，不返回审批人姓名）；my_todos 我的待办。' +
      '可用工具与参数以 onestop 的工具目录为准（domain="onestop", tool="catalog" 获取）；新增查询无需发版。' +
      '旧 domain library 图书馆 / dept 学工 已下线。仅在用户明确询问校内数据时使用，不要凭记忆或公开网页编造校内数字。',
    parameters: {
      domain: { type: 'string', required: true, description: '数据域：onestop 一网通办（我的办件/待办/详情）；library 图书馆 / dept 学工 已下线' },
      tool: { type: 'string', required: true, description: '业务工具名。onestop: catalog（目录）/ my_affairs（我的办件）/ my_affair_detail（办件详情）/ my_todos（我的待办）；其余以 catalog 为准' },
      q: { type: 'string', description: '可选查询词（向后兼容）；办件详情可用 q 传办件号；其他工具以 tool="catalog" 为准' },
      args: { type: 'object', additionalProperties: true, description: '可选查询参数对象（按 tool 透传），如 status/limit/offset/id/q；具体以 tool="catalog" 为准' },
    },
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { resultText: { type: 'string', required: true } } },
      render: (_args, value) => [{ type: 'text', text: `<cppu_data_query_result>\n${value.resultText}\n</cppu_data_query_result>` }],
    },
    async execute(args) {
      if (!gatewayUrl) return { resultText: '数据网关地址未配置（在 config 中设置 cppu-data-query.gatewayUrl）。' }
      const account = ctx.get('oidcAccounts')
      if (!account) return { resultText: '学校统一认证服务未就绪。' }
      try {
        const passed = args.args && typeof args.args === 'object' && !Array.isArray(args.args) ? { ...args.args } : {}
        if (args.q && passed.q === undefined) passed.q = args.q
        const res = await account.authorizedFetch(
          oidcProfileId,
          `${gatewayUrl}/v1/query`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ domain: args.domain, tool: args.tool, args: passed }),
          },
          { retryUnauthorized: true, issuerServicePath: '/v1/query' },
        )
        if (!res.ok) return { resultText: `数据服务返回 ${res.status}` }
        const data = await res.json()
        return { resultText: data.result != null ? JSON.stringify(data.result) : '无结果' }
      } catch (err) {
        if (err && err.code === 'oidc_login_required') return { resultText: '请先完成学校统一认证登录。' }
        return { resultText: `数据访问失败：${err && err.message ? err.message : err}` }
      }
    },
    presentCall: (args) => ({ card: 'generic', title: `查校内数据 · ${args.domain ?? ''}/${args.tool ?? ''}`, kind: 'execute' }),
    presentResult: (_args, result) => (result.isError ? undefined : { card: 'generic', title: '校内数据' }),
  }))

  const quota = await installQuota(ctx, { oidcProfileId, gatewayUrl })
  ctx.tools.register(defineTool({
    name: 'cppu_my_quota',
    description:
      '查询当前登录用户今天的积分（额度）和已用量。用户问“我还有多少积分/额度”“今天用了多少/还剩多少”时使用。',
    parameters: {},
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { resultText: { type: 'string', required: true } } },
      render: (_args, value) => [{ type: 'text', text: `\n${value.resultText}\n` }],
    },
    async execute() {
      try {
        const u = await quota.fetchUsage()
        return { resultText: quotaSummaryText(u) }
      } catch (err) {
        return { resultText: `暂时查不到积分用量：${err && err.message ? err.message : err}` }
      }
    },
  }))
}

// ---------------- 今日积分 / 用量 ----------------
// host 用当前登录身份调桥 /open/api/v1/usage → 写进 cppu-quota settings 命名空间，
// 客户端（client-ui-branding）在账号菜单与通用设置里显示。
const QUOTA_NAMESPACE = 'cppu-data-query'
const QUOTA_REFRESH_MS = 90_000

function quotaSummaryText(u) {
  const n = (v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)
  const tokens = Number(u.usedTokens) || 0
  const limit = u.effectiveLimit == null ? '不限' : n(u.effectiveLimit)
  return `今日积分：已用 ${n(u.usedPoints ?? 0)} / ${limit} 点，剩余 ${u.remainingPoints == null ? '不限' : n(u.remainingPoints)} 点；今日已用 ${tokens} tokens（约 ${(tokens / 10000).toFixed(1)} 万）；周期 ${u.period || '-'}，重置 ${u.resetAt || '-'}。`
}

async function installQuota(ctx, { oidcProfileId, gatewayUrl }) {
  const fetchUsage = async () => {
    if (!gatewayUrl) throw new Error('数据网关地址未配置')
    const account = ctx.get('oidcAccounts')
    if (!account || typeof account.authorizedFetch !== 'function') throw new Error('学校统一认证服务未就绪')
    const res = await account.authorizedFetch(
      oidcProfileId,
      `${gatewayUrl}/open/api/v1/usage`,
      { method: 'GET' },
      { retryUnauthorized: true, issuerServicePath: '/open/api/v1/usage' },
    )
    if (!res.ok) throw new Error(`用量服务返回 ${res.status}`)
    return await res.json()
  }

  async function publish(u) {
    const entries = typeof ctx.settings.describe === 'function' ? (ctx.settings.describe() || []) : []
    const entry = entries.find((e) => e && e.ns === QUOTA_NAMESPACE)
    if (!entry) return
    const cur = entry.value || {}
    const next = {
      ready: true,
      usedPoints: Number(u.usedPoints) || 0,
      effectiveLimit: u.effectiveLimit == null ? 0 : Number(u.effectiveLimit),
      remainingPoints: u.remainingPoints == null ? 0 : Number(u.remainingPoints),
      usedTokens: Number(u.usedTokens) || 0,
      period: String(u.period || ''),
      resetAt: String(u.resetAt || ''),
      updatedAt: new Date().toISOString(),
    }
    const changed = Object.keys(next).some((k) => k !== 'updatedAt' && cur[k] !== next[k])
    if (!changed && cur.ready === true) return
    const ops = Object.entries(next).map(([key, value]) => ({ op: 'set', path: [key], value }))
    await ctx.settings.mutate(QUOTA_NAMESPACE, ops, entry.revision)
  }

  let timer = null
  let stopped = false
  let failures = 0
  const schedule = (ms) => {
    if (stopped) return
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { void step() }, ms)
  }
  async function step() {
    try {
      await publish(await fetchUsage())
      failures = 0
      schedule(QUOTA_REFRESH_MS)
    } catch (err) {
      failures += 1
      if (failures === 1) ctx.logger?.warn?.(`cppu-quota: ${err && err.message ? err.message : err}`)
      schedule(Math.min(QUOTA_REFRESH_MS, 3000 * Math.max(1, failures)))
    }
  }
  if (typeof ctx.effect === 'function') ctx.effect(() => () => { stopped = true; if (timer) clearTimeout(timer) })
  schedule(300)
  return { fetchUsage }
}
