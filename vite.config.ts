import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      // Permite servir arquivos de fora da raiz do projeto, se necessário
      // ou corrige problemas de permissão em caminhos complexos no Windows
      strict: false,
    },
  },
})