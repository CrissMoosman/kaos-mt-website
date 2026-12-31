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
 * Offer CTA. Reports InitiateCheckout to Meta when someone leaves for GymDesk,
 * because the purchase itself happens on GymDesk's site.
 * trackSingle is deliberate: Tag Manager loads a second pixel on this site,
 * and plain "track" would send the event to both.
 */
export default function OfferButton({ name, price, signupUrl, className }: OfferButtonProps) {
  function trackClick() {
    window.fbq?.("trackSingle", PIXEL_ID, "InitiateCheckout", {
      content_name: name,
      value: price,
      currency: "USD",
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
