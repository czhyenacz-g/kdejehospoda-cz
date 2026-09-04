// Doména kdejehospoda.cz zatím nemusí být připojená na Vercelu — SITE_URL
// se odvozuje automaticky z Vercel preview/production URL (VERCEL_URL),
// stejný vzor jako KdeJeMetro.cz. Po připojení vlastní domény stačí
// nastavit NEXT_PUBLIC_SITE_URL, kód se měnit nemusí.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
