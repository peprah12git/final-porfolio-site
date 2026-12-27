import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Absolute URL for link previews. Set SITE_URL once you have a custom domain;
// until then Vercel's production URL is used automatically.
const siteUrl = process.env.SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');

const siteMeta = () => ({
  name: 'site-meta',
  transformIndexHtml: (html: string) => html.replaceAll('%SITE_URL%', siteUrl),
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), siteMeta()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
