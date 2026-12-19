import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // مسیرهای نسبی: خروجی build روی هر مسیر یا هاستی (مثلاً GitHub Pages) کار می‌کند
})
