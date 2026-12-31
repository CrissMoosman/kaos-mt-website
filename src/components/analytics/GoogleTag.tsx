const GTM_ID = "GTM-PKP7KPTG";

const initScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
`;

/**
 * Google tag for the KAOSMT Tag Manager container.
 * Rendered once inside <head> in the root layout, so every page gets exactly
 * one tag, server-rendered as Google's install instructions require.
 * gtm.js loads async, so it doesn't block rendering.
 */
export default function GoogleTag() {
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      <script dangerouslySetInnerHTML={{ __html: initScript }} />
    </>
  );
}
