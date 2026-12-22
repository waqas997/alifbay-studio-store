import "./globals.css";
import { seedProducts } from "../lib/products";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alifbay-studio-store.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AlifBay Studio Store | Kids Islamic, Urdu & Activity Printables",
    template: "%s | AlifBay Studio Store",
  },
  description:
    "Printable Islamic activity books, Urdu Alif Bay workbooks, Arabic alphabet flashcards, Ramadan activity books and coloring pages for kids ages 3-10. Instant PDF download, print at home.",
  keywords: [
    "Urdu Alif Bay workbook", "learn Urdu for kids", "Islamic activity book for kids",
    "Arabic alphabet flashcards", "Ramadan activity book", "Little Muslim activity book",
    "Urdu handwriting practice", "Salah tracker for kids", "Muslim kids printables",
    "Islamic printables", "kids coloring pages printable",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "AlifBay Studio Store",
    title: "AlifBay Studio Store | Kids Islamic, Urdu & Activity Printables",
    description:
      "Urdu Alif Bay workbooks, Islamic activity books, Arabic flashcards and Ramadan printables for kids. Instant download PDFs.",
    url: siteUrl,
    images: [{ url: "/covers/cover-urdu-alif-bay-bundle.png", alt: "Urdu Alif Bay Bilingual Bundle" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AlifBay Studio Store | Kids Islamic & Urdu Printables",
    description: "Printable activity books for little Muslims and Urdu learners. Instant PDF download.",
    images: ["/covers/cover-urdu-alif-bay-bundle.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "AlifBay Studio Store",
      url: siteUrl,
      sameAs: ["https://www.pinterest.com/alifbaystudiostore/"],
    },
    {
      "@type": "WebSite",
      name: "AlifBay Studio Store",
      url: siteUrl,
    },
    ...seedProducts.map((p) => ({
      "@type": "Product",
      name: p.title,
      description: p.description,
      image: `${siteUrl}${p.image}`,
      category: p.category,
      offers: {
        "@type": "Offer",
        price: p.price,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${siteUrl}/#shop`,
      },
    })),
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="top">Instant download printables for little Muslims &amp; Urdu learners</div>
        <header>
          <div className="nav">
            <a className="logo" href="/">
              <span className="mark">ا</span>
              <span>
                <b>AlifBay</b>
                <small>Studio Store</small>
              </span>
            </a>
            <nav className="menu">
              <a href="/#shop">Shop</a>
              <a href="/#how">How It Works</a>
              <a href="/admin">Admin</a>
            </nav>
            <a className="btn" href="/#shop">Shop Now</a>
          </div>
        </header>
        {children}
        <footer>
          <div className="foot">
            <div>
              <b>AlifBay Studio Store</b>
              <p>Kids Islamic, Urdu &amp; activity printables — made with love for little learners.</p>
            </div>
            <div>
              <b>Connect</b>
              <a href="https://www.pinterest.com/alifbaystudiostore/" target="_blank" rel="noreferrer">Pinterest</a>
              <a href="/admin">Admin Dashboard</a>
            </div>
          </div>
          <div className="small">© 2026 AlifBay Studio Store. All books are digital PDF downloads. Secure payment by Stripe.</div>
        </footer>
      </body>
    </html>
  );
}
