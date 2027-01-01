import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import PostList from "@/components/PostList";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Code & Coffee: essays and notes by Subhash Jha on C++, machine learning, system design and working in software.",
};

export default async function WritingPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const tags = getAllTags();
  const activeTag = tag && tags.includes(tag) ? tag : undefined;
  const posts = getAllPosts().filter((p) => !activeTag || p.tags?.includes(activeTag));

  return (
    <>
      <Nav />
      <main className="shell page">
        <header className="page-head">
          <h1>Code &amp; Coffee</h1>
          <p>
            Essays and notes on C++, machine learning, system design, and what it&apos;s like to work in software. There&apos;s
            an <a href="/feed.xml">RSS feed</a> too.
          </p>
        </header>

        <nav className="tags" aria-label="Filter posts by tag">
          <Link href="/blog" aria-current={activeTag ? undefined : "true"}>
            All
          </Link>
          {tags.map((t) => (
            <Link key={t} href={`/blog?tag=${encodeURIComponent(t)}`} aria-current={t === activeTag ? "true" : undefined}>
              {t}
            </Link>
          ))}
        </nav>

        <PostList posts={posts} descriptions />
      </main>
    </>
  );
}
