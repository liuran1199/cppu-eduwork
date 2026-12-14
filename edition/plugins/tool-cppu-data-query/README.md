# CPPU 校内数据查询工具

[English](README_EN.md)

CPPU（CPPU）校内数据查询插件，提供 `cppu_data_query(domain, tool, q)` 工具：

携带当前登录身份（OIDC）经数据网关鉴权查询图书馆（library）与学工（dept）数据，越权会被拒绝。

- `gatewayUrl`：数据网关地址（桥的 `/v1/query`）。
- `oidcProfileId`：企业标识，默认 `police-ai`。
