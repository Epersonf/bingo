import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/bingo/",
  plugins: [react()],
  test: {
    environment: "node",
    api: { host: "127.0.0.1" },
    pool: "threads",
    poolOptions: { threads: { singleThread: true } },
  },
});
