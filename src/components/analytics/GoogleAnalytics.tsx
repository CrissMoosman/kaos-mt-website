const GA_ID = "G-CJPHMF5YE2";

const initScript = `
window.gaLayer = window.gaLayer || [];
window.gaTrack = function(){gaLayer.push(arguments);};
gaTrack('js', new Date());
gaTrack('config', '${GA_ID}');
`;

/**
 * Google Analytics 4. Rendered once inside <head> in the root layout.
 * GA tracks client-side navigations itself through enhanced measurement.
 *
 * Uses its own data layer on purpose. If Tag Manager is added back, its tags
 * can't pick up these events and count them a second time.
 */
export default function GoogleAnalytics() {
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}&l=gaLayer`} />
      <script dangerouslySetInnerHTML={{ __html: initScript }} />
    </>
  );
}
