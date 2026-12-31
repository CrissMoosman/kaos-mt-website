import type { Metadata } from "next";
import OfferPage from "@/components/offers/OfferPage";
import { starterPass } from "@/data/offers";

const title = "14 Days of Muay Thai for $39 | KAOSMT Helena, MT";
const description =
  "Try every class at KAOSMT for 14 days: Muay Thai, self-defense and conditioning in Helena, MT. No experience needed.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function StartPage() {
  return <OfferPage offer={starterPass} />;
}
