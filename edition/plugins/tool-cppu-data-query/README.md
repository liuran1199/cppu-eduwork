# @cppu/dsh-tool-data-query

CPPU（CPPU）校内数据查询工具。

提供 `cppu_data_query(domain, tool, q)` 工具，携带当前登录身份经数据网关鉴权查询图书馆/学工数据。

网关地址通过插件配置 `gatewayUrl` 提供，企业标识 `oidcProfileId`（默认 police-ai）。
