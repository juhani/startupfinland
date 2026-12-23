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
        <div className="sf-partners">
          <p>In partnership with</p>
          <ul>
            <li>
              <a href="https://sanfrancisco.fi">
                <img className="wordmark" src="/partners/sfa-line-white.png" alt="San Francisco Agency" width={241} height={24} loading="lazy" />
              </a>
            </li>
            <li>
              <a href="https://e28.fi"><img src="/partners/e28-community.png" alt="" width={48} height={48} loading="lazy" />E28 Community</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
