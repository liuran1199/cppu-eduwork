# CPPU 校内数据查询工具

[English](README_EN.md)

CPPU 校内数据查询插件，提供 `cppu_data_query(domain, tool, q, args)` 工具：

携带当前登录身份（OIDC）经数据网关鉴权查询一网通办（onestop，仅本人：我的办件 / 办件详情 / 我的待办）数据，越权会被拒绝。可用工具与参数以 `domain="onestop", tool="catalog"` 为准，新增查询无需发版。旧 library / dept 域已下线。`args` 为通用查询参数对象（如 status/limit/offset/id/q），`q` 向后兼容。

- `gatewayUrl`：数据网关地址（桥的 `/v1/query`）。
- `oidcProfileId`：企业标识，默认 `cppu-ai`。
