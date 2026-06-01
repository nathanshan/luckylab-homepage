import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const title = "Lucky AI Lab — AI for a More Imaginative World";
const description =
  "Lucky AI Lab INC is building the AI-native future of social, content, and entertainment.";

export const metadata: Metadata = {
  metadataBase: new URL("https://luckylab.ai"),
  title: {
    default: title,
    template: "%s | Lucky AI Lab",
  },
  description,
  applicationName: "Lucky AI Lab",
  keywords: [
    "AI-native",
    "AI social",
    "AI entertainment",
    "AI content",
    "generative AI",
    "social entertainment",
    "multimodal AI",
    "interactive storytelling",
    "Lucky AI Lab",
  ],
  authors: [{ name: "Lucky AI Lab INC" }],
  creator: "Lucky AI Lab INC",
  publisher: "Lucky AI Lab INC",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://luckylab.ai",
    siteName: "Lucky AI Lab",
    title,
    description: "Building the AI-native future of social, content, and entertainment.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lucky AI Lab - AI for a More Imaginative World",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Building the AI-native future of social, content, and entertainment.",
    images: ["/og-image.png"],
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
        {children}
        <Analytics />
      </body>
    </html>
  );
}
