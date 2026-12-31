import type { Metadata } from "next";
import OfferPage from "@/components/offers/OfferPage";
import { reset } from "@/data/offers";

const title = "28-Day Reset, Starts January 25 | KAOSMT Helena, MT";
const description =
  "28 days of coached Muay Thai, self-defense and conditioning in Helena, MT. $99, limited to 15 people. No experience needed.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function ResetPage() {
  return <OfferPage offer={reset} />;
}
