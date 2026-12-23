import type { Metadata } from "next";
import Link from "next/link";
import { LinkedInFeed } from "@/components/LinkedInFeed";
import { formatDate, posts } from "@/content/posts";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const numbers = [
  ["3,000+", "Startups"],
  ["20+", "Unicorns"],
  ["€1.6B", "VC Invested (2023)"],
  ["50,000+", "Startup employees"],
];

const reasons = [
  ["World-class ecosystem", "Helsinki ranks among the top startup hubs in Europe, with a dense network of accelerators, co-working spaces, and deep tech talent."],
  ["Government-backed support", "Business Finland provides grants, loans, and internationalisation funding to early-stage and growth companies across all sectors."],
  ["Nordic work culture", "Flat hierarchies, trust-based management, and one of the world's best work-life balances make Finland a magnet for global talent."],
];

export default function Home() {
  return (
    <>
      <section className="wrap sf-hero">
        <p className="eyebrow">Finland's startup environment</p>
        <h1>Startup <em>Finland</em></h1>
        <p className="lead">
          Finland is one of Europe's most exciting startup destinations — combining world-leading education, a thriving
          tech community, and strong public investment in innovation.
        </p>
        <div className="sf-actions">
          <a className="sf-btn" href="https://www.startupfinland.fi">Explore the ecosystem</a>
          <a className="sf-btn sf-btn--secondary" href="https://www.businessfinland.fi">Business Finland</a>
        </div>
      </section>

      <section className="wrap" aria-label="Finland in numbers">
        <dl className="numbers">
          {numbers.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap section" id="why-finland">
        <h2 className="headline-1">Why build in Finland?</h2>
        <div className="cards">
          {reasons.map(([title, copy]) => (
            <div className="sf-feature" key={title}><h3>{title}</h3><p>{copy}</p></div>
          ))}
        </div>
      </section>

      <section className="section section--soft" id="articles">
        <div className="wrap">
          <h2 className="headline-1">Latest articles</h2>
          <div className="posts">
            {posts.map((post) => (
              <article className="post" key={post.slug}>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <p>{post.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LinkedInFeed />
    </>
  );
}
