# CPPU Data Query

[中文](README.md)

A DeepSeek Harness plugin that queries CPPU internal data through the data gateway with the signed-in identity.

- `cppu_data_query(domain, tool, q, args)`: query onestop (one-stop service) data for the signed-in user only (my affairs / affair detail / my todos); out-of-scope access is denied by the gateway. Discover tools and parameters via `domain="onestop", tool="catalog"`; new queries need no release. The old library / dept domains are retired. `args` is a generic query-parameter object (status/limit/offset/id/q); `q` is kept for backward compatibility.
- `gatewayUrl`: the data gateway base URL (the bridge `/v1/query`).
- `oidcProfileId`: the organization id, default `cppu-ai`.
