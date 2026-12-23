/** DollarDeploy runs the standalone server, so the output mode is set here instead of being generated at build time. */
module.exports = {
  output: "standalone",
  // The articles are not published for now. Their texts are in content/posts.json:
  // remove this redirect, and add them back to app/sitemap.ts, to publish them again.
  redirects: async () => [{ source: "/blog/:path*", destination: "/", permanent: false }],
};
