# CPPU Policy Search

[中文](README.md)

A DeepSeek Harness plugin for the CPPU internal policy/procedure index.

- `cppu_policy_search`: search the policy index for title, document number, date, volume and snippets.
- `cppu_policy_read`: read the full text of a policy by id.

The service URL is provided via plugin config `baseURL` or the `CPPU_POLICY_SEARCH_URL` environment variable (no credentials).
