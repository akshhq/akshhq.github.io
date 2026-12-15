import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Keep the root directly servable on branch-based GitHub Pages and Live Server.
// Vite serves the TypeScript entry in development and bundles it for index.html.
export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      name: 'portfolio-dev-entry',
      apply: 'serve',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          // The static studio shares the stylesheet without mounting the React homepage.
          if (!html.includes('./assets/portfolio.js')) {
            return html.replace('./assets/portfolio.css', './src/style.css')
          }
          return html
            .replace('<link rel="stylesheet" href="./assets/portfolio.css">', '')
            .replace('./assets/portfolio.js', './src/main.tsx')
        },
      },
    },
  ],
  optimizeDeps: { entries: ['src/main.tsx'] },
  define: { 'process.env.NODE_ENV': JSON.stringify(command === 'build' ? 'production' : 'development') },
  build: {
    outDir: 'assets',
    emptyOutDir: false,
    lib: { entry: 'src/main.tsx', formats: ['es'], fileName: 'portfolio', cssFileName: 'portfolio' },
  },
}))
