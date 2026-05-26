import type { Metadata } from "next";
import { Montserrat, Lato } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { absoluteUrl, BASE_DOMAIN } from "@/lib/site";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const practiceAreas = [
  "Derecho de Familia",
  "Derecho Laboral",
  "Amparos de Salud",
  "Derecho Penal",
  "Derecho Administrativo",
  "Ejecuciones y Cobros",
  "Daños y Perjuicios / Mala Praxis",
  "Defensa del Consumidor",
  "Asesoramiento a Empresas y Sociedades",
];

export const metadata: Metadata = {
  title: {
    default: "Estudio Jurídico Crnkovic | Abogados en Santa Cruz y Chubut",
    template: "%s | Estudio Jurídico Crnkovic",
  },
  description:
    "Estudio jurídico con abogados en Santa Cruz y Chubut, atención directa, consulta inicial y asesoramiento en familia, laboral, penal, administrativo y consumidor.",
  metadataBase: new URL(BASE_DOMAIN),
  icons: {
    icon: "/logo (1).png",
    shortcut: "/logo (1).png",
    apple: "/logo (1).png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Estudio Jurídico Crnkovic | Abogados en Santa Cruz y Chubut",
    description:
      "Atención directa de abogados del estudio, consulta inicial y asesoramiento legal en Santa Cruz y Chubut.",
    url: absoluteUrl("/"),
    siteName: "Estudio Jurídico Crnkovic",
    images: [
      {
        url: absoluteUrl("/logo%20(1).png"),
        width: 512,
        height: 512,
        alt: "Estudio Jurídico Crnkovic - Logo",
      },
    ],
    locale: "es_AR",
    type: "website",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Estudio Jurídico Crnkovic",
    description:
      "Estudio jurídico con abogados en Santa Cruz y Chubut, atención directa y consulta inicial.",
    url: absoluteUrl("/"),
    image: absoluteUrl("/logo%20(1).png"),
    logo: absoluteUrl("/logo%20(1).png"),
    telephone: "+54 9 297 457-3242",
    email: "estudiojuridicocrnk@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Galería Comercial - Local 10, Av. 25 de Mayo",
      addressLocality: "Las Heras",
      addressRegion: "Santa Cruz",
      postalCode: "9017",
      addressCountry: "AR",
    },
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=Galeria%20Comercial%20Local%2010%2C%20Av%2025%20de%20Mayo%2C%20Las%20Heras%20Santa%20Cruz%209017%20Argentina",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      "https://m.facebook.com/EstudioJuridicoCrnk",
      "https://instagram.com/estudiojuridicocrnk",
    ],
    areaServed: [
      { "@type": "AdministrativeArea", name: "Santa Cruz" },
      { "@type": "AdministrativeArea", name: "Chubut" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Áreas de Práctica",
      itemListElement: practiceAreas.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
        },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Estudio Jurídico Crnkovic",
    url: absoluteUrl("/"),
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        <meta name="google-site-verification" content="PgCZFUqebkiuiEVyY82YMBK9h7M29VOcPPkffkH0mNM" />
      </head>
      <body
        className={`${montserrat.variable} ${lato.variable} antialiased transition-all duration-300`}
      >
        <Header />
        <main className="transition-all duration-500">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
