import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' permite publicar em GitHub Pages sem configurar o nome do repositório
export default defineConfig({ plugins: [vue()], base: './' })
