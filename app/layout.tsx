import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/use-auth";

export const metadata: Metadata = {
  title: {
    default: "Optima - AI Cost Optimization Advisor",
    template: "%s | Optima",
  },
  description:
    "Empower your organization to maximize cloud and AI investments through intelligent cost analysis, optimization recommendations, and automated savings strategies. Built with enterprise-grade security and compliance.",
  keywords: [
    "cost optimization",
    "cloud cost management",
    "AI cost optimization",
    "FinOps",
    "cloud spending",
    "AWS cost optimization",
    "enterprise cost management",
    "AI model optimization",
    "cost analytics",
    "cloud efficiency",
  ],
  authors: [{ name: "Optima AI" }],
  creator: "Optima AI",
  publisher: "Optima AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://optima-ai-advisor.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Optima - AI Cost Optimization Advisor",
    description:
      "Maximize your cloud and AI investments with intelligent cost analysis and optimization recommendations.",
    url: "https://optima-ai-advisor.vercel.app",
    siteName: "Optima AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Optima AI Cost Optimization Advisor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Optima - AI Cost Optimization Advisor",
    description:
      "Maximize your cloud and AI investments with intelligent cost analysis and optimization recommendations.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
