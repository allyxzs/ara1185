# ARA 1185 — Loneliness Companion

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> A small moon to keep you company — log moments of connection and see what lifts you.

## What it does

Log moments of connection (call, walk, message, group) and see mood lift, minutes and your best connection type. Interface in English, Portuguese and Spanish — selector in the page, preference saved in localStorage, English by default.

Deterministic offline demo (fictional data, fixed reference dates):

```bash
./bin/ara1185 demo
./bin/ara1185 analyze exemplo/dados.json
```

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Run it

```bash
./bin/ara1185 serve   # http://127.0.0.1:11850
./bin/ara1185 --version
make check
```

Language: TypeScript (standard library only, zero dependencies). Layout: crescent-moon orbit hero, connection cards orbiting below; palette accent `#c4b5fd` on a dark premium dashboard.

## Local API

- `GET /api/health` → `{"ok":true,"agente":"ara1185","porta":11850}`
- `GET /api/demo`
- `POST /api/analyze` with JSON like `{"moments":[{"day":"2026-12-11","type":"call","minutes":40,"mood_before":5,"mood_after":7}]}`

## Tests

```bash
make test   # core, server and EN/PT/ES i18n + README link checks
make check  # tests + grafico.svg byte diff + demo + example
```

## Privacy

Local and private: binds only `127.0.0.1:11850`, no external network, no CDN, no telemetry, no account. Your entries never leave this machine; nothing is stored unless you save it yourself.

## Honest limits

Honest limits: this is a private self-reflection aid, not therapy, diagnosis or medical advice, and it does not replace a qualified professional or support service. If you ever feel you might harm yourself, please contact local emergency services or a trusted person right away. Nothing leaves this machine.

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
