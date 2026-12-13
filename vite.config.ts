import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { viteSourceLocator } from "@metagptx/vite-plugin-source-locator";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    viteSourceLocator({
      prefix: "mgx",
    }),
    react(),
    {
      name: 'save-transparent-image',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/api/save-image' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => {
              body += chunk;
            });
            req.on('end', () => {
              try {
                const { base64Data, filename } = JSON.parse(body);
                const data = base64Data.replace(/^data:image\/png;base64,/, "");
                const targetPath = path.resolve(__dirname, 'public/images', filename);
                fs.writeFileSync(targetPath, data, 'base64');
                console.log(`Successfully generated and saved transparent image: ${filename}`);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ status: 'success' }));
              } catch (e) {
                console.error("Failed to save image:", e);
                res.writeHead(500);
                res.end('Error saving image');
              }
            });
          } else {
            next();
          }
        });
      }
    }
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
}));
