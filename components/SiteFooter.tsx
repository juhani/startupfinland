import Link from "next/link";

const partners = [
  { name: "San Francisco Agency", url: "https://sanfrancisco.fi", logo: "/partners/san-francisco-agency.png" },
  { name: "E28 Community", url: "https://e28.fi", logo: "/partners/e28-community.png" },
];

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
            {partners.map(({ name, url, logo }) => (
              <li key={name}>
                <a href={url}><img src={logo} alt="" width={48} height={48} loading="lazy" />{name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
