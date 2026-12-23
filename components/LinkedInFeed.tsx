import Script from "next/script";

/** Startup100's LinkedIn posts. The content and look of the feed are set in the Elfsight account. */
export function LinkedInFeed() {
  return (
    <section className="wrap section" id="linkedin">
      <div className="section-head">
        <h2 className="headline-1">Latest from Startup100</h2>
        <a className="to-100" href="https://www.linkedin.com/company/startup100/posts/">See all posts on LinkedIn</a>
      </div>
      <div className="elfsight-app-71473e8b-8ed0-4ddc-89f6-3c735f2d4157 feed" data-elfsight-app-lazy="" suppressHydrationWarning />
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
    </section>
  );
}
