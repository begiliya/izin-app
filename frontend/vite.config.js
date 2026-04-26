import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/izin-talep": "http://localhost:3001",
      "/izinler": "http://localhost:3001",
      "/izin-durum": "http://localhost:3001",
    },
  },
});
