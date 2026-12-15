import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Nebby Awards",
  description:
    "A neighborhood community platform with anonymous forums and annual community-voted awards.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Suspense>
          <Providers>
            <Header />
            <main className="flex-1">{children}</main>
          </Providers>
        </Suspense>
      </body>
    </html>
  );
}
