import { defineConfig } from "vite"

export default defineConfig(({ command, isPreview, mode }) => {
  const dev = command === "serve" && !isPreview && mode !== "test"
  const name = mode === "gemini" ? mode : process.env.PAPERSHIELD_READER_PROVIDER
  const provider = dev && (name === "ollama" || name === "gemini") ? name : null
  return {
    define: { "import.meta.env.READER_PROVIDER": JSON.stringify(provider) },
    server: {
      host: "127.0.0.1",
      proxy: dev ? {
        "^/api/reader$": {
          target: "http://127.0.0.1:8787",
          bypass(req) {
            if (req.method !== "POST") return false
          },
        },
      } : undefined,
    },
  }
})
