import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, "src");

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": srcDir,
      api: path.resolve(srcDir, "api"),
      Assets: path.resolve(srcDir, "Assets"),
      components: path.resolve(srcDir, "components"),
      constants: path.resolve(srcDir, "constants"),
      hooks: path.resolve(srcDir, "hooks"),
      pages: path.resolve(srcDir, "pages"),
      Routes: path.resolve(srcDir, "Routes"),
      utils: path.resolve(srcDir, "utils"),
    },
  },
});
