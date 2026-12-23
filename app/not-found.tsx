import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap sf-hero">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="lead">The page may have moved, or the address may be wrong.</p>
      <Link className="sf-btn" href="/">Go to the front page</Link>
    </section>
  );
}
