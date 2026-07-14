# vantage_mfe_mapas

MFE **Mapas** de Vantage. Se conecta al orquestador (puerto 5200)
via Module Federation.

## Dev standalone

```bash
npm install
npm run dev
```

Corre en http://localhost:5212

## Estructura

- `src/App.tsx` — componente principal expuesto como `./App` a los remotos.
- `src/main.tsx` — entrypoint standalone (solo se usa cuando corre solo).
- `src/theme.css` — tokens Vantage compartidos con el orquestador.

## Integracion

El orquestador consume este MFE via `vite.config.ts`:

```ts
vantage_mapas: 'http://localhost:5212/assets/remoteEntry.js'
```

Cuando esto se despliegue, cambiar la URL al dominio de produccion.
