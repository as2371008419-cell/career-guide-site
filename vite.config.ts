import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite 构建配置（支持根路径与 GitHub Pages 子路径自动适配）
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});
