import eslintPluginTailwindcss from "eslint-plugin-tailwindcss";
import { defineConfig } from "eslint/config";
import js from "@eslint/js";

export default defineConfig(
  js.configs.recommended,
  eslintPluginTailwindcss.configs.recommended,
  {
    settings: {
      tailwindcss: {
        cssConfigPath: "../../apps/client/globals.css",
      },
    },
  },
);
