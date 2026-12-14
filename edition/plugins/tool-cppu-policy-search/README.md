# CPPU 校内规章制度检索工具

[English](README_EN.md)

CPPU（CPPU）校内规章制度/办事指南检索插件，提供两个工具：

- `cppu_policy_search`：检索制度库，返回标题、文号、发布日期、分册与命中片段。
- `cppu_policy_read`：按 id 读取某份制度的完整正文。

服务地址通过插件配置 `baseURL` 或环境变量 `CPPU_POLICY_SEARCH_URL` 提供（不含凭据）。
