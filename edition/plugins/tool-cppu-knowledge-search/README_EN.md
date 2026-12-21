# CPPU Knowledge Center tools

[中文](README.md)

Registers `cppu_knowledge_search` and `cppu_knowledge_read` for JDwork sessions.
Search covers official policies, notices and campus news with source metadata;
read verifies a specific article or chunk window. Results clearly separate
policies from notices/news and report empty, degraded or unavailable searches
without inventing evidence.

Configure `baseURL` to the knowledge center endpoint (for example
`https://jdwork.cppu.edu.cn/knowledge`), or use the `CPPU_KNOWLEDGE_SEARCH_URL`
environment variable; no credentials.
