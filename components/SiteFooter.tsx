import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="sf-footer on-brand">
      <div className="wrap sf-footer__in">
        <Link href="/"><img src="/lockup-on-dark.svg" alt="Startup Finland" width={132} height={48} loading="lazy" /></Link>
        <div>
          <p><Link href="/about">About us</Link></p>
          <p><a href="https://startup100.net">Startup100</a> is a non-profit media published by Startup Finland.</p>
          <p>Startup Finland ry, Helsinki</p>
        </div>
      </div>
    </footer>
  );
}
