import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="sf-footer on-brand">
      <div className="wrap sf-footer__in">
        <Link href="/"><img src="/lockup-on-dark.svg" alt="Startup Finland" width={132} height={48} loading="lazy" /></Link>
        <p><a href="https://startup100.net">startup100.net</a></p>
      </div>
    </footer>
  );
}
