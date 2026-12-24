import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The CV, and the privacy page in each language.
  build: { rolldownOptions: { input: ['index.html', 'privacy/index.html', 'sv/integritet/index.html'] } },
})
