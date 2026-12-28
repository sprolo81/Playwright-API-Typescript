# Playwright API Testing - TypeScript

Framework TypeScript equivalente al proyecto JavaScript original. Incluye Playwright API testing, configuración por variables de entorno, autenticación Bearer opcional, Allure, reporte HTML y GitHub Actions.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

```bash
npm install
```

Copia `.env.example` a `.env` y configura:

```env
API_TOKEN=your_token_here
API_BASE_URL=https://jsonplaceholder.typicode.com
```

No subas `.env` al repositorio. El archivo está incluido en `.gitignore`.

> JSONPlaceholder es una API pública de demostración y no valida el token. Para probar autenticación real, reemplaza `API_BASE_URL` por la URL de tu API y configura un token válido.

## Ejecutar

```bash
npm test
npm run test:api
npm run typecheck
```

## Reportes

Playwright genera el reporte HTML en `playwright-report/`. Allure guarda los resultados en `allure-results/`.

```bash
npm run report
```

## Estructura

```text
playwright-api-typescript-env-auth/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── tests/
│   └── api.spec.ts
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## ¿Qué cambió respecto a JavaScript?

- `playwright.config.js` pasa a `playwright.config.ts`, con `import` y `export default`.
- `tests/api.spec.js` pasa a `tests/api.spec.ts`.
- Se agrega `tsconfig.json` con `strict: true` y el comando `npm run typecheck`.
- Se tipa la respuesta del endpoint mediante la interfaz `Post`.
- La cabecera `Authorization: Bearer ...` se agrega cuando `API_TOKEN` está configurado.
- Se agrega `.env.example`; no se distribuyen credenciales reales.
- El workflow de GitHub Actions valida tipos antes de ejecutar las pruebas. Para API testing no es necesario instalar navegadores.

## Variables en GitHub Actions

En **Settings → Secrets and variables → Actions**, crea:

- `API_BASE_URL`
- `API_TOKEN` (si tu API requiere autenticación)

El workflow las inyecta durante la ejecución; no es necesario guardar `.env` en GitHub.
