"use client";

import Button from "@/components/ui/Button";
import { PIXEL_ID } from "@/components/analytics/MetaPixel";

type OfferButtonProps = {
  name: string;
  price: number;
  signupUrl: string | null;
  className?: string;
};

/**
 * Offer CTA. Reports the click to Meta and Google Analytics when someone leaves for GymDesk,
 * because the purchase itself happens on GymDesk's site.
 * trackSingle keeps the event on our own pixel, even if another tag ever
 * loads a second one.
 */
export default function OfferButton({ name, price, signupUrl, className }: OfferButtonProps) {
  function trackClick() {
    window.fbq?.("trackSingle", PIXEL_ID, "InitiateCheckout", {
      content_name: name,
      value: price,
      currency: "USD",
    });
    window.gaTrack?.("event", "begin_checkout", {
      value: price,
      currency: "USD",
      items: [{ item_name: name, price, quantity: 1 }],
    });
  }

  return (
    <span onClick={signupUrl ? trackClick : undefined} className="contents">
      <Button href={signupUrl ?? "/contact"} className={className}>
        Claim Your Spot
      </Button>
    </span>
  );
}
