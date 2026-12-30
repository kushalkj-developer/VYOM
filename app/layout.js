import "./globals.css";
import { FAQS } from "../libs/faq-data.js";
import { GITHUB_URL, SITE_URL, YOUTUBE_URL } from "../libs/site.js";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "VYOM — Jarvis AI Assistant & AI Agent for Android and PC",
  description:
    "VYOM is a Jarvis-style AI assistant with two bodies — an Android app and a PC app — sharing one brain on Cloudflare Workers. Control your PC from mobile, pair both devices with one secret code, and self-host the backend yourself.",
  keywords: [
    "VYOM",
    "Jarvis",
    "Jarvis for Android",
    "Jarvis AI assistant",
    "PC Jarvis",
    "AI agent",
    "Android AI assistant",
    "AI assistant for PC",
    "control PC from mobile",
    "mobile to PC control",
    "Cloudflare AI backend",
    "Cloudflare Workers assistant",
    "personal AI assistant",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "VYOM",
    title: "VYOM — Jarvis AI Assistant & AI Agent for Android and PC",
    description:
      "One soul. Two bodies. A Jarvis-style AI assistant for Android and PC, synced by a Cloudflare Workers brain you deploy yourself.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VYOM — Jarvis AI Assistant for Android and PC",
    description: "One soul. Two bodies. Jarvis-style AI, synced by a Cloudflare Workers brain.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  themeColor: "#050509",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "VYOM",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      founder: { "@type": "Person", name: "Kushal", url: YOUTUBE_URL },
      sameAs: [YOUTUBE_URL, GITHUB_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: "VYOM",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "SoftwareApplication",
      name: "VYOM",
      url: SITE_URL,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Android, Windows, macOS, Linux",
      description:
        "Jarvis-style dual-body AI assistant: a mobile app for Android and a PC app sharing one brain on Cloudflare Workers.",
      featureList: [
        "Jarvis-style AI assistant for Android (mobile APK)",
        "Jarvis-style AI assistant for PC (Windows, macOS, Linux)",
        "Control your PC from your mobile via a Cloudflare relay",
        "Shared memory and real-time session handoff between devices",
        "Voice-first wake word on mobile, keyboard-first on PC",
        "One-secret-code device pairing",
        "Self-hosted Cloudflare Workers backend (wrangler deploy)",
        "Model-agnostic: works with any OpenAI-compatible endpoint",
      ],
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
