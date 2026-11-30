# TRUE SURF Mini App

True Surf v25 перенесён с автономного HTML-прототипа на Next.js App Router и TypeScript. Структура экранов, визуальный стиль и demo-функции сохранены.

## Контент и бренд-база

Актуальный factual snapshot для реализации находится в [docs/brand-base.md](docs/brand-base.md).

Канонический рабочий source of truth хранится в Google Drive в документе **“TRUE SURF — Research & Brand Base”**. Старые коммерческие предложения и прототипные тексты не считаются актуальными фактами автоматически.

## Локальный запуск

```bash
npm install
npm run dev
```

Проверка:

```bash
npm run lint
npm run typecheck
npm run build
```

Cloudflare Workers:

```bash
npm run preview
npm run deploy
```

Демо-заявки и статусы сохраняются только в `localStorage` текущего устройства.

## Cloudflare Free: статическая сборка (VII-216)

```bash
npm run build:static
npm run preview:static
```

`out/` содержит предварительно построенный Next.js HTML и исходные public assets.
`wrangler.static.jsonc` обслуживает их без серверного Worker entrypoint, D1/R2 или
Node.js runtime. Telegram SDK, tracker, landing-parts и localStorage остаются
на клиенте. Это устраняет серверный рендеринг из запросов этого приложения.
Исходный OpenNext config и существующие deploy workflows сохранены для rollback;
отдельный pinned workflow `true-surf-app` этим изменением не затрагивается.

После интеграционной проверки переключение существующего `true-surf` выполняется
явно через `npm run deploy:static`. Эта команда использует тот же Worker и домен;
новый платный сервис не создаётся. CI выполняет static build, lint/typecheck и
Wrangler dry run без deployment или Cloudflare credentials.

<!-- viiversion-case-library -->
## Portfolio case

[Product purpose, user journey and engineering evidence](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/true-surf.md) · [All VIIVERSION cases](https://github.com/mirozdanie6v/viiversion/blob/main/docs/cases/README.md)
