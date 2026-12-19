# Long Gil Studio — API Documentation (`/docs`)

Complete REST API v1 reference for **Long Gil Studio** (`https://longgilstudio.com`). For interactive sandbox testing and API keys, visit [https://longgilstudio.com/developers](https://longgilstudio.com/developers).

## Authentication

All public read endpoints (`GET /v1/studio.json`, `GET /v1/projects.json`, `GET /openapi.json`, `GET /llms.txt`) require no authentication (`auth: none`). For sandbox testing, pass `X-API-Key: lgs_sandbox_demo_key_v1`.

## Endpoints & Example Requests

```bash
# 1. Studio metadata
curl -sS https://longgilstudio.com/v1/studio.json -H "Accept: application/json" -H "X-API-Version: v1"

# 2. Projects catalog
curl -sS https://longgilstudio.com/v1/projects.json -H "Accept: application/json" -H "X-API-Version: v1"

# 3. Sandbox environment
curl -sS https://longgilstudio.com/v1/sandbox.json -H "X-API-Key: lgs_sandbox_demo_key_v1"

# 4. CLI usage
npx @longgilstudio/cli projects --format json
```

## Rate Limits & Versioning

- **Rate Limits**: The site is static (GitHub Pages) and sends no rate-limit headers. Please self-throttle to about 60 requests per minute.
- **Versioning & Deprecation**: URL path `/v1/` (the `X-API-Version` header is ignored), with 90-day notice in `/llms.txt` and `/AGENTS.md`.

