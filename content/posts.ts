import data from "./posts.json";

export type Post = {
  slug: string;
  date: string;
  title: string;
  description: string;
  body: { type: string; text: string }[];
};

/** Newest first. Add an article by adding an entry to posts.json. */
export const posts: Post[] = [...data].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
