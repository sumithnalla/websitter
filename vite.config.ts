import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { viteSourceLocator } from "@metagptx/vite-plugin-source-locator";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    viteSourceLocator({
      prefix: "mgx",
    }),
    react(),
  ],
  server: {
    headers: {
      "Cache-Control": "no-store",
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, '/');
          const contentRoot = '/src/content/pages/';
          const contentIndex = normalizedId.indexOf(contentRoot);
          if (contentIndex !== -1) {
            const section = normalizedId.slice(contentIndex + contentRoot.length).split('/')[0];
            return `content-${section}`;
          }
          if (normalizedId.includes('/src/content/blog/')) return 'content-blog';
          if (normalizedId.includes('/src/pages/home/')) return 'home-page';
          if (normalizedId.includes('/src/templates/')) return 'content-templates';
          if (normalizedId.includes('/src/components/sections/')) return 'content-sections';
        },
      },
    },
  },
}));
