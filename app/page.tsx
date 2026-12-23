import type { Metadata } from "next";
import { LinkedInFeed } from "@/components/LinkedInFeed";
import { highlights, numbers, organisations, statisticsUrl, studySource } from "@/content/ecosystem";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="wrap sf-hero">
        <h1>The Finnish <em>startup ecosystem</em> in one place</h1>
        <p className="lead">
          Startup Finland brings together the key figures, the national organisations and the latest news of Finland's
          startup ecosystem.
        </p>
        <div className="sf-actions">
          <a className="sf-btn" href="#ecosystem">Meet the organisations</a>
          <a className="sf-btn sf-btn--secondary" href={statisticsUrl}>Explore the statistics</a>
        </div>
      </section>

      <section className="wrap" id="highlights">
        <h2 className="headline-1">Highlights</h2>
        <div className="numbers on-brand">
          <dl>
            {numbers.map(({ value, label }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p>Source: <a href={studySource.url}>{studySource.name}</a>, {studySource.published}</p>
        </div>
        <div className="cards">
          {highlights.map(({ title, text, source, url }) => (
            <div className="sf-feature" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <p className="source">Source: <a href={url}>{source}</a></p>
            </div>
          ))}
        </div>
        <p className="more">
          The Finnish Startup Community publishes figures for several years: <a href={statisticsUrl}>see all startup statistics</a>.
        </p>
      </section>

      <section className="section section--soft" id="ecosystem">
        <div className="wrap">
          <h2 className="headline-1">National organisations</h2>
          <p className="lead section-lead">The main organisations that work for startups across Finland. Each one is independent of Startup Finland.</p>
          <ul className="orgs">
            {organisations.map(({ name, fullName, text, url, link }) => (
              <li key={name}>
                <div><h3>{name}</h3>{fullName && <p className="org-name">{fullName}</p>}</div>
                <p>{text}</p>
                <a href={url} aria-label={`${name}: ${link}`}>{link}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LinkedInFeed />
    </>
  );
}
