import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caleb's Career Consulting — Design Your Own Access",
  description:
    "A 5-week career blueprint for high school and college students. Precision targeting, personal branding, networking, and the skill stack that makes top companies take notice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
