import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,       // npm run dev opens at http://localhost:5173
    open: true,       // auto-opens browser on dev start
    strictPort: false, // if port is busy, try next available port
  },
  build: {
    outDir:    "dist",      // Azure Static Web Apps reads from this folder
    sourcemap: false,       // disable for production
    rollupOptions: {
      output: {
        // Split vendor bundle for faster loading
        manualChunks: {
          vendor: ["react", "react-dom"],
        },
      },
    },
  },
});
