import { defineConfig } from "vite";
import { cp } from "node:fs/promises";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        resolve(__dirname, "index.html"),
        resolve(__dirname, "about.html"),
        resolve(__dirname, "contact.html"),
        resolve(__dirname, "events.html"),
        resolve(__dirname, "gallery.html"),
        resolve(__dirname, "participants.html"),
        resolve(__dirname, "registration.html")
      ]
    }
  },
  plugins: [
    {
      name: "copy-static-assets",
      async closeBundle() {
        await cp(
          resolve(__dirname, "assets"),
          resolve(__dirname, "dist/assets"),
          { recursive: true }
        );
      }
    }
  ]
});
