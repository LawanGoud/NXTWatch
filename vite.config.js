// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    server: {
      proxy: {
        "/apis": {
          target: "https://apis.ccbp.in",
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/apis/, ""),
        },
      },
    },
  };
});
