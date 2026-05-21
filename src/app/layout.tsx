import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";

export const metadata: Metadata = {
  title: "SciCodeBench - Industrial Code Generation Benchmark",
  description:
    "A comprehensive benchmark for evaluating LLMs on real-world industrial code generation across 20 subdomains, 4 languages, and 579 sub-problems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <ParticleBackground />
        <div className="relative z-10">
          <Navbar />
          <main className="w-full">{children}</main>
        </div>
      </body>
    </html>
  );
}
