import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Free Digital Marketing Consultation | Aesha Barracharya",
  description:
    "Book a free 1:1 consultation call and get a customized digital marketing plan for your business.",
  openGraph: {
    title: "Get a Customized Digital Marketing Plan for Your Business",
    description:
      "Book a free 1:1 consultation call and understand what your business should do next to get more visibility, inquiries, and growth.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Get a Customized Digital Marketing Plan for Your Business",
    description:
      "Book a free 1:1 consultation call and get a customized digital marketing plan for your business.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
