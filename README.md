# Playwright API Testing - TypeScript

Pruebas de API con Playwright y TypeScript. Incluye tests de inicio de sesión y consulta paginada de estudiantes.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

```bash
npm install
```

Crea un archivo `.env` en la raíz del proyecto con la URL base de una API que implemente las rutas probadas y las credenciales:

```env
API_BASE_URL=https://api-production-0475e4e4.up.railway.app
AUTH_EMAIL=your_email@example.com
AUTH_PASSWORD=your_password_here
```

`API_BASE_URL` es obligatorio; no hay una URL predeterminada. El servidor debe implementar `POST /api/v1/auth/login` y `GET /api/v1/students`. No subas `.env` al repositorio. Está excluido mediante `.gitignore`.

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

El test de login valida `POST /api/v1/auth/login`. El test de estudiantes inicia sesión, toma el token de la respuesta y consulta la primera página de hasta cinco resultados.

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

En **Settings → Secrets and variables → Actions**, crea estos secrets:

- `API_BASE_URL`
- `AUTH_EMAIL`
- `AUTH_PASSWORD`

El workflow los inyecta durante la ejecución; no guardes `.env` ni credenciales en el repositorio.
