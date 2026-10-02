import type { Metadata } from "next";
import { Geist, Geist_Mono, VT323, Press_Start_2P } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";
import "./modern.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Abdi Desalegn - Portfolio",
    template: "%s | Abdi Desalegn"
  },
  description:
    "Computer Science and Engineering graduate passionate about development, physics, and cybersecurity.",
  keywords: [
    "Abdi Desalegn",
    "Abdi",
    "Desalegn",
    "AbdiDesalegn",
    "software engineer",
    "web developer",
    "MERN",
    "React",
    "Next.js",
    "cybersecurity",
    "computational physics",
    "portfolio",
    "Ethiopia"
  ],
  authors: [{ name: "Abdi Desalegn" }],
  creator: "Abdi Desalegn",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://abdidesalegn.vercel.app"
  ),
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ],
    shortcut: "/favicon.ico"
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    title: "Abdi Desalegn - Portfolio",
    description:
      "Computer Science and Engineering graduate passionate about development, physics, and cybersecurity.",
    siteName: "Abdi Desalegn",
    images: [
      {
        url: "/profile-photo.png",
        width: 1200,
        height: 1200,
        alt: "Abdi Desalegn"
      },
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Abdi Desalegn - Software Engineer & Developer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdi Desalegn - Portfolio",
    description:
      "Computer Science and Engineering graduate passionate about development, physics, and cybersecurity.",
    images: ["/og-image.png", "/profile-photo.png"]
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${vt323.variable} ${pressStart.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              try {
                var stored = localStorage.getItem('theme');
                var theme = (stored === 'modern' || stored === 'retro') ? stored : 'modern';
                document.documentElement.setAttribute('data-theme', theme);
              } catch (e) {
                document.documentElement.setAttribute('data-theme', 'modern');
              }
            })();`
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
