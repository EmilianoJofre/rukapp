import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    // Necesario para que Docker pueda reenviar el puerto hacia el host
    host: "0.0.0.0",
    // Polling para hot reload dentro de Docker (los eventos de fs no siempre
    // se propagan correctamente a través del bind mount en macOS/Windows)
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
