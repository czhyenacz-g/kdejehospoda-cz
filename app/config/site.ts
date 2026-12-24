// Produkce má vždy adresu kdejehospoda.cz, aby canonical a sitemap neukazovaly
// na adresu jednoho nasazení. Náhledy používají vlastní VERCEL_URL.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_ENV === "production"
    ? "https://kdejehospoda.cz"
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");
