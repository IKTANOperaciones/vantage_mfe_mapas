import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'
import tailwindcss from '@tailwindcss/vite'

/**
 * vantage_mfe_mapas
 *
 * MFE remoto de "Mapas". Expone su componente App via Module
 * Federation para que el orquestador (puerto 5200) lo consuma.
 * En dev standalone corre en http://localhost:5212.
 */
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'vantage_mfe_mapas',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './src/App.tsx',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  server:  { port: 5212, strictPort: true },
  preview: { port: 5212, strictPort: true },
  build:   { target: 'esnext', modulePreload: false },
})
