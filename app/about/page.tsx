import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About us",
  description: "Startup Finland is a non-profit association that works for Finnish startups and publishes Startup100.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div className="wrap section">
      <article className="article">
        <header>
          <p className="eyebrow">About us</p>
          <h1 className="headline-1">A non-profit association for Finnish startups</h1>
          <p className="lead">
            Startup Finland connects organisations across the Finnish startup ecosystem and creates better exit
            opportunities for companies at every stage.
          </p>
        </header>
        <div className="prose">
          <h2>What we work for</h2>
          <p>
            Our purpose is to look after the common interests of startups, improve the conditions they operate in, and
            develop their international cooperation.
          </p>
          <p>
            We follow how the companies in the field develop, bring people together at events, discussions and training,
            and do research and publishing.
          </p>
          <h2>Startup100</h2>
          <p>
            <a className="to-100" href="https://startup100.net">Startup100</a> is a non-profit media published by Startup
            Finland. Since January 2013 it has ranked Finnish startups by their online presence in a monthly Top 100 chart.
          </p>
          <h2>The association</h2>
          <p>
            Startup Finland ry is based in Helsinki. It was registered in 2014 as Startup100 ry and took its current name
            in 2020. Business ID 2645125-6.
          </p>
          <h2>Contact</h2>
          <p>
            Juhani Polkko, Founder &amp; Chairman
            <br />
            <a href="mailto:juhani@startupfinland.com">juhani@startupfinland.com</a>
            <br />
            <a href="tel:+358405430825">+358 40 543 0825</a>
          </p>
        </div>
      </article>
    </div>
  );
}
