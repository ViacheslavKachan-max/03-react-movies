import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(() => {
  const isVercel = process.env.VERCEL === "1" || process.env.VERCEL === "true";
  const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

  return {
    base: isGitHubActions && !isVercel ? "/03-react-movies/" : "/",
    plugins: [react()],
    build: {
      sourcemap: true,
    },
  };
});
