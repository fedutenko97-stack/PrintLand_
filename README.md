# Сайт PrintLand — повний монорепозиторій (5 ролей)

Це готовий каркас, який об'єднує роботу **Frontend Lead**, **Motion/3D**, **CMS/Content**, **Backend/API**, **Platform/QA & Performance**.
Підходить для імпорту в StackBlitz (працює Next.js із API-роутами) та для викладення на GitHub.

## Запуск локально/StackBlitz
1. `npm i`
2. `npm run dev:stackblitz` (Next.js + API routes)
3. Відкрити http://localhost:3000

> У продакшні можна винести бекенд у `apps/api` (NestJS). У цьому каркасі він як скелет (щоб CI не ламався).

## Структура
- `apps/site` — Next.js App Router (маркетинг, блог, продукти, API-роути для демо).
- `apps/api` — NestJS скелет (auth/users/contact/orders/webhooks), Prisma схема.
- `packages/ui` — дизайн-система (Button, Input, Card, Typography) + мікровзаємодії.
- `packages/contracts` — контракти контенту та API (TypeScript + Zod).
- `content-models/` — приклади схем для **Sanity** і **Strapi**.
- `.github/workflows/ci.yml` — CI скелет (typecheck/build), Playwright заглушка.
- `scripts/lighthouse.mjs` — заглушка для Lighthouse.

## PR-именування
- `feat/ui-kit`, `feat/routes`, `feat/seo`
- `feat/motion`, `feat/three-scenes`
- `feat/cms-schemas`, `feat/cms-client`, `feat/i18n`
- `feat/api-auth`, `feat/api-orders`, `feat/api-webhooks`
- `chore/ci`, `test/e2e`, `chore/perf`, `chore/security`
