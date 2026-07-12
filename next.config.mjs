/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Aparte output-dir mogelijk (bijv. NEXT_DIST_DIR=.next-prod) zodat een
  // productie-build/-server niet botst met een draaiende `next dev` die
  // .next herschrijft.
  distDir: process.env.NEXT_DIST_DIR || '.next',
};

export default nextConfig;
