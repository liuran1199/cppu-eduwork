import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'tool-cppu-data-query'
export const inject = ['tools', 'settings']

export async function apply(ctx, config = {}) {
  const oidcProfileId = config.oidcProfileId || 'cppu-ai'
  const gatewayUrl = (config.gatewayUrl || '').replace(/\/+$/, '')

  ctx.tools.register(defineTool({
    name: 'cppu_data_query',
    description:
      '查询校内数据（带当前登录身份，经数据网关鉴权）。只能查当前用户本人或授权范围内的数据，越权会被拒绝。涉及“我的…/查我的…/学校有多少学生/某学院多少学生”等问题时使用，不要凭记忆或公开网页编造校内数字。',
    parameters: {
      domain: { type: 'string', required: true, description: '数据域：library 图书馆 / dept 学工(学生数据)' },
      tool: { type: 'string', required: true, description: '业务工具名。library: my_loans/my_fines/my_holds/my_profile/check_seats/search_books/library_stats/count_books；dept: whoami/college_overview/student_list/warning_list/dorm_stats' },
      q: { type: 'string', description: '可选查询词；search_books 等工具用，如书名、作者、关键词' },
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
        const res = await account.authorizedFetch(
          oidcProfileId,
          `${gatewayUrl}/v1/query`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ domain: args.domain, tool: args.tool, args: args.q ? { q: args.q } : {} }),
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
const QUOTA_NAMESPACE = 'cppu-quota'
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

  if (typeof ctx.settings?.register !== 'function') return { fetchUsage }

  const { default: z } = await import('@deepseek-ai/schemastery')
  const schema = z.object({
    ready: z.boolean().default(false).hidden(),
    usedPoints: z.number().default(0).hidden(),
    effectiveLimit: z.number().default(0).hidden(),
    remainingPoints: z.number().default(0).hidden(),
    usedTokens: z.number().default(0).hidden(),
    period: z.string().default('').hidden(),
    resetAt: z.string().default('').hidden(),
    updatedAt: z.string().default('').hidden(),
  })
  const scope = ctx.settings.register(QUOTA_NAMESPACE, schema, {
    base: { ready: false, usedPoints: 0, effectiveLimit: 0, remainingPoints: 0, usedTokens: 0, period: '', resetAt: '', updatedAt: '' },
    applies: 'live',
  })

  async function publish(u) {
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
    const cur = scope.get() || {}
    const changed = Object.keys(next).some((k) => k !== 'updatedAt' && cur[k] !== next[k])
    if (!changed && cur.ready) return
    const entries = typeof ctx.settings.describe === 'function' ? ctx.settings.describe() : []
    const entry = entries.find((e) => e && (e.ns === QUOTA_NAMESPACE || e.namespace === QUOTA_NAMESPACE))
    const ops = Object.entries(next).map(([key, value]) => ({ op: 'set', path: [key], value }))
    await ctx.settings.mutate(QUOTA_NAMESPACE, ops, entry?.revision)
  }

  let busy = false
  async function refresh() {
    if (busy) return
    busy = true
    try {
      await publish(await fetchUsage())
    } catch (err) {
      ctx.logger?.warn?.(`cppu-quota: ${err && err.message ? err.message : err}`)
    } finally {
      busy = false
    }
  }

  const timer = setInterval(() => { void refresh() }, QUOTA_REFRESH_MS)
  if (typeof ctx.effect === 'function') ctx.effect(() => () => clearInterval(timer))
  void refresh()
  return { fetchUsage }
}
