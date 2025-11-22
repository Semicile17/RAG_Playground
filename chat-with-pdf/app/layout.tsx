import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "PDF Chat Assistant - Intelligent Document Conversations",
  description: "Upload PDF documents and have intelligent conversations with AI. Ask questions, get insights, and explore your documents like never before.",
  keywords: ["PDF", "chat", "AI", "document", "conversation", "analysis"],
  authors: [{ name: "PDF Chat Assistant" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "PDF Chat Assistant - Intelligent Document Conversations",
    description: "Upload PDF documents and have intelligent conversations with AI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "PDF Chat Assistant",
    description: "Intelligent conversations with your PDF documents",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}