import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, posts } from "@/content/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, siteName: "Startup Finland" },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="wrap section">
      <article className="article">
        <header>
          <Link href="/#articles">Back to articles</Link>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <h1 className="headline-1">{post.title}</h1>
          <p className="lead">{post.description}</p>
        </header>
        <div className="prose">
          {post.body.map(({ type, text }, i) => (type === "h2" ? <h2 key={i}>{text}</h2> : <p key={i}>{text}</p>))}
        </div>
      </article>
    </div>
  );
}
