export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://alifbay-studio-store.vercel.app";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/#shop`, changeFrequency: "weekly", priority: 0.9 },
  ];
}
