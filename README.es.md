# ARA 1185 — Compañero contra la Soledad

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Una pequeña luna para acompañarte — registra momentos de conexión y mira qué te levanta.

## Qué hace

Registra momentos de conexión (llamada, paseo, mensaje, grupo) y mira ánimo, minutos y tu mejor tipo de conexión. Interfaz en inglés, portugués y español — selector en la página, preferencia guardada en localStorage, inglés por defecto.

Demostración determinista sin conexión (datos ficticios, fechas de referencia fijas):

```bash
./bin/ara1185 demo
./bin/ara1185 analyze exemplo/dados.json
```

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1185 serve   # http://127.0.0.1:11850
./bin/ara1185 --version
make check
```

Language: TypeScript (standard library only, zero dependencies). Layout: crescent-moon orbit hero, connection cards orbiting below; palette accent `#c4b5fd` on a dark premium dashboard.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1185","porta":11850}`
- `GET /api/demo`
- `POST /api/analyze` with JSON like `{"moments":[{"day":"2026-12-11","type":"call","minutes":40,"mood_before":5,"mood_after":7}]}`

## Pruebas

```bash
make test   # core, server and EN/PT/ES i18n + README link checks
make check  # tests + grafico.svg byte diff + demo + example
```

## Privacidad

Local and private: binds only `127.0.0.1:11850`, no external network, no CDN, no telemetry, no account. Your entries never leave this machine; nothing is stored unless you save it yourself.

## Límites honestos

Límites honestos: esto es un apoyo privado de autorreflexión, no es terapia, diagnóstico ni consejo médico, y no sustituye a un profesional cualificado ni a un servicio de apoyo. Si alguna vez sientes que podrías hacerte daño, contacta de inmediato con emergencias locales o una persona de confianza. Nada sale de esta máquina.

## Licencia

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
