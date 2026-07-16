import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: '/SIGOT/',
  server: {
    host: true,
    port: 5175,
    allowedHosts: true,
    hmr: {
      protocol: "wss",
      clientPort: 443,
    },
  },
  plugins: [react()],
});
