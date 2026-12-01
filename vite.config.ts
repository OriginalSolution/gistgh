import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: {
    host: "127.0.0.1",
    port: 43125,
    proxy: { "/api": "http://127.0.0.1:8787" },
  },
  define: {
    "process.env.NEXT_PUBLIC_ALLOW_UNCLEARED_IMAGES": JSON.stringify("false"),
    "process.env.ALLOW_UNCLEARED_IMAGES": JSON.stringify("false"),
  },
});
