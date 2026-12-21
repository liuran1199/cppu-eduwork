# CPPU 知识中心检索工具

[English](README_EN.md)

为 JDwork 会话注册 `cppu_knowledge_search` 与 `cppu_knowledge_read`：

- 搜索覆盖知识中心的正式制度、通知公告和官网新闻；返回原文片段、条号、文号、发布日期、发文单位和来源链接。
- 搜索固定 `dedupe=1`，默认返回 6 篇文档，最多 10 篇；支持 `scope`、`sort=recent`、`after`、`before`。
- 读取按 `article_no` 或 `offset/limit` 查看原文片段，用于核对引用。
- 工具结果和技能文案明确区分制度、通知与新闻，并在空结果、降级、超时或 503 时如实说明。

`baseURL` 配置指向知识中心（如 `https://jdwork.cppu.edu.cn/knowledge`），也可用环境变量 `CPPU_KNOWLEDGE_SEARCH_URL`；不含凭据。
