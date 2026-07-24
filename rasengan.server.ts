import { defineConfig } from "@rasenganjs/server";

export default defineConfig({
  entry: "src/main.ts",
  port: 3000,
  preset: "bun",
});
