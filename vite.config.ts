import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import crypto from "crypto";

// /Images/* is served with a one-year immutable cache (vercel.json), so a file replaced
// under the same name is never refetched by browsers that already have it. Append a
// content hash to the visiting card images so every replacement gets a new URL.
const fileVersion = (rel: string) => {
  try {
    return crypto.createHash("md5").update(fs.readFileSync(path.resolve(__dirname, rel))).digest("hex").slice(0, 10);
  } catch {
    return String(Date.now());
  }
};

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  define: {
    __VISITING_CARD_VERSIONS__: JSON.stringify({
      front: fileVersion("public/Images/VisitingCard/visitingcard_front.png"),
      back: fileVersion("public/Images/VisitingCard/visitingcard_back.png"),
    }),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
