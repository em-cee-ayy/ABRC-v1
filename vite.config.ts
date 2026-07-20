import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base stays "/" — this deploys as a standalone site at the domain root.
export default defineConfig({
  base: "/",
  plugins: [react()],
});
