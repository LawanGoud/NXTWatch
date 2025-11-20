// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(() => {
  return {
    plugins: [react()],
    esbuild: {
      // quiet a couple of noisy esbuild warnings in dev builds (optional)
      // you can remove this section if you don't need it
      logOverride: {
        "this-is-undefined-in-esm": "silent",
      },
    },
    server: {
      proxy: {
        // Proxy requests from /apis/* to https://apis.ccbp.in/*
        // dev: /apis/login  -> https://apis.ccbp.in/login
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
