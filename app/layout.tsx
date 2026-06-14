import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aakhya Chaudhary | Data Engineer",
  description:
    "Building reliable data pipelines, cloud data systems, and analytics-ready datasets."
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
