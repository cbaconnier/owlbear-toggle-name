import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/owlbear-toggle-name/",
  build: {
    rollupOptions: {
      input: {
        background: resolve(__dirname, "background.html"),
      },
    },
  },
  server: {
    cors: {
      origin: "https://www.owlbear.rodeo",
    },
  },
});
