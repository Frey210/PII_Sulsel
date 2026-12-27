# PII Sulsel — static prototype preview

This repository contains the static website and its isolated deployment
configuration. The website is not an official operational portal until
organizational approval. Preserve prototype labels and illustration notices.

Proposed preview hostname: `pii-sulsel.mtcgroup.co.id`.
Origin: `http://127.0.0.1:13160` on the VPS, tunnel vps1.
The domain route is configured separately by the owner.

Run from this directory:

```sh
docker compose up -d --wait
curl -fsS http://127.0.0.1:13160/healthz
```

No database or backend is required. Internal documents must remain outside
the public Git repository and web root. The preview uses noindex.
To stop this preview only, run `docker compose stop web` here.
