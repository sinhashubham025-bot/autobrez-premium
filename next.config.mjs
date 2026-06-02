import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pin the file-tracing root to THIS project. A parent directory also contains
  // a lockfile, so without this Next.js infers the wrong workspace root and
  // emits a warning.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
