# Playwright API Testing - TypeScript

Pruebas de API con Playwright y TypeScript. Incluye tests de inicio de sesión y consulta paginada de estudiantes.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

```bash
npm install
```

Crea un archivo `.env` en la raíz del proyecto con las credenciales de prueba:

```env
AUTH_EMAIL=your_email@example.com
AUTH_PASSWORD=your_password_here
API_TOKEN=your_bearer_token_here
```

No subas `.env` al repositorio. Está excluido mediante `.gitignore`.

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

El test de login valida `POST /api/v1/auth/login`. El test de estudiantes envía un Bearer token y consulta la primera página de hasta cinco resultados.

## Estructura

```text
playwright-api-typescript-env-auth/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── tests/
│   └── api.spec.ts
├── .gitignore
├── package.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## Variables en GitHub Actions

En **Settings → Secrets and variables → Actions**, crea:

- `AUTH_EMAIL`
- `AUTH_PASSWORD`
- `API_TOKEN`

El workflow las inyecta durante la ejecución; no guardes `.env` ni credenciales en el repositorio.
