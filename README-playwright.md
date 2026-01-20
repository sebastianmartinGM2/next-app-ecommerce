Uso rápido - ejecutar la app y tests Playwright

1) Instala dependencias:

```bash
npm install
```

2) Inicia la app en modo desarrollo (puerto 3000):

```bash
npm run dev
```

3) En otra terminal, instala navegadores Playwright (solo la primera vez):

```bash
npx playwright install
```

4) Ejecuta los tests E2E:

```bash
npm run test:e2e
```

La página de administración de artículos estará en `/articles`.
