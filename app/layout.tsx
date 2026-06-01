import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "block",
});

export const metadata: Metadata = {
  title: "Command Centre",
  description: "Abie's ops dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.className} h-full`}>
      <body className="min-h-full bg-neo-bg">{children}</body>
    </html>
  );
}
