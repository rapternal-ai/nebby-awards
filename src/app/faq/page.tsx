import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { FaqBrowser } from "./faq-browser";

export const metadata: Metadata = {
  title: "FAQ | Nebby Awards",
  description: "Frequently asked questions about the Nebby Awards and your community.",
};

export default function FaqPage() {
  return (
    <div className="flex flex-col">
      <FaqBrowser />
      <Footer />
    </div>
  );
}