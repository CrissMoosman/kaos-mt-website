import Image from "next/image";
import Link from "next/link";

/** Ad landing pages: no site menu, so the offer stays the main choice. */
export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="absolute top-0 inset-x-0 z-20 mix-blend-screen">
        <div className="max-w-[1080px] mx-auto px-6 py-4">
          <Link href="/" className="inline-block">
            <Image
              src="/kaos-shield-logo.webp"
              alt="KAOSMT home"
              width={64}
              height={64}
              loading="eager"
              className="w-14 h-14 object-contain"
            />
          </Link>
        </div>
      </header>
      {children}
    </>
  );
}
