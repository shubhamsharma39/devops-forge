import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevOpsForge — Premium Cloud & Infrastructure Engineering",
  description: "Secure. Automate. Scale. High-performance cloud infrastructure, Kubernetes, and CI/CD automation for startups and enterprises.",
  openGraph: {
    title: "DevOpsForge — Premium Cloud & Infrastructure Engineering",
    description: "Secure. Automate. Scale. High-performance cloud infrastructure, Kubernetes, and CI/CD automation for startups and enterprises.",
    url: "https://devopsforge.netlify.app/",
    siteName: "DevOpsForge",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DevOpsForge - Enterprise Cloud Architecture",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevOpsForge — Premium Cloud & Infrastructure Engineering",
    description: "Secure. Automate. Scale. High-performance cloud infrastructure, Kubernetes, and CI/CD automation for startups and enterprises.",
  },
  icons: {
    icon: "/favicon.ico",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-[#050816] text-[#ededed] font-sans antialiased overflow-x-hidden selection:bg-[#3B82F6]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
