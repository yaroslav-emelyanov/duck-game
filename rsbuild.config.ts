import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  server: {
    proxy: {
      "/api/v1": {
        target: "http://v2991160.hosted-by-vdsina.ru",
      },
    },
  },
  plugins: [pluginReact()],
});
