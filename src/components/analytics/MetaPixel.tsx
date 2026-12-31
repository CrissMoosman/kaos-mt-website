export const PIXEL_ID = "1962911604693954";

const initScript = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${PIXEL_ID}');
fbq('track', 'PageView');
`;

/**
 * Meta Pixel base code. Rendered once inside <head> in the root layout.
 * Tracks the initial PageView; MetaPixelPageView tracks client-side
 * navigations after that.
 */
export default function MetaPixel() {
  return <script dangerouslySetInnerHTML={{ __html: initScript }} />;
}

/**
 * Fallback for visitors without JavaScript. Must render in <body> —
 * an <img> inside <noscript> is not valid in <head>.
 */
export function MetaPixelNoscript() {
  return (
    <noscript>
      {/* Tracking beacon, not content: next/image doesn't apply here. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        alt=""
        src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
      />
    </noscript>
  );
}
