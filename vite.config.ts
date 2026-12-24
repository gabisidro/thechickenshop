import path from "node:path"; // Helps write folder paths
import tailwindcss from "@tailwindcss/vite"; // Tailwind plugin
import react from "@vitejs/plugin-react"; // React plugin
import { defineConfig } from "vite"; // Vite's config helper

export default defineConfig({
  plugins: [react(), tailwindcss()], // Turn on React and Tailwind
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } }, // "@/..." means "src/..."
});