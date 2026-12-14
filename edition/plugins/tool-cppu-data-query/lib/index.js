import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'tool-cppu-data-query'
export const inject = ['tools']

export function apply(ctx, config = {}) {
  const oidcProfileId = config.oidcProfileId || 'police-ai'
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
}
