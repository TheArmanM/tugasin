import "./globals.css";
import { services, faqs } from "../lib/data";

const title =
  "TUGASIN | Jasa Tugas Purwokerto | Skripsi, Olah Data SPSS, Coding & Paket Kampus";
const description =
  "TUGASIN, jasa tugas berbasis di Purwokerto untuk area Purwokerto & sekitarnya: skripsi & makalah, olah data SPSS, jasa coding, dan paket kampus. Buka 24 jam, estimasi fleksibel sesuai deadline. Order langsung via WhatsApp admin.";

export const metadata = {
  metadataBase: new URL("https://tugasinpurwokerto.my.id"),
  title,
  description,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/favicon-32.png?v=2", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    title,
    description:
      "Tugas numpuk? Tugasin aja. Jasa tugas berbasis di Purwokerto, melayani Purwokerto & sekitarnya: skripsi & makalah, olah data SPSS, coding, dan paket kampus, buka 24 jam, estimasi fleksibel sesuai deadline.",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary",
    title,
    description:
      "Jasa tugas berbasis di Purwokerto, melayani Purwokerto & sekitarnya. Buka 24 jam, estimasi fleksibel sesuai deadline.",
    images: ["/logo.png"],
  },
  other: { "color-scheme": "light" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f8f1e4",
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "TUGASIN",
  url: "https://tugasinpurwokerto.my.id/",
  description:
    "Jasa tugas berbasis di Purwokerto untuk area Purwokerto dan sekitarnya: skripsi dan makalah, olah data SPSS, jasa coding, dan paket kampus.",
  areaServed: { "@type": "City", name: "Purwokerto" },
  telephone: "+62-895-6223-62595",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday", "Tuesday", "Wednesday", "Thursday",
      "Friday", "Saturday", "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  sameAs: ["https://whatsapp.com/channel/0029VbDjIsvFsn0Wf3q7gf45"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Layanan TUGASIN",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: `${s.name} (${s.tags.join(", ")})`,
      },
    })),
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
