import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Adds absolute og:image / og:url tags only when VITE_SITE_URL is set (e.g. https://worshipstage.example). */
function socialMeta(siteUrl: string | undefined): Plugin {
  return {
    name: 'social-meta',
    transformIndexHtml() {
      if (!siteUrl) return [];
      const base = siteUrl.replace(/\/$/, '');
      return [
        { tag: 'meta', attrs: { property: 'og:url', content: base + '/' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: base + '/og-image.png' }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' }, injectTo: 'head' },
      ];
    },
  };
}

// GitHub Pages serves this project at https://eldanpaderan.github.io/worshipstage/
// This is the only place the base path is set.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    base: '/worshipstage/',
    plugins: [react(), socialMeta(env.VITE_SITE_URL)],
  };
});
