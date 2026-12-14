# CPPU Data Query

[中文](README.md)

A DeepSeek Harness plugin that queries CPPU internal data through the data gateway with the signed-in identity.

- `cppu_data_query(domain, tool, q)`: query library / student-affairs data; out-of-scope access is denied by the gateway.
- `gatewayUrl`: the data gateway base URL (the bridge `/v1/query`).
- `oidcProfileId`: the organization id, default `police-ai`.
