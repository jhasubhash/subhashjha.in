import Link from "next/link";
import type { Post } from "@/lib/posts";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default function PostList({ posts, descriptions = false }: { posts: Post[]; descriptions?: boolean }) {
  return (
    <ol className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            <h3>{post.title}</h3>
            {descriptions && <p className="post-list-desc">{post.description}</p>}
            <p className="post-list-meta">
              <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
              <span>{post.readTime.replace("~", "")}</span>
            </p>
          </Link>
        </li>
      ))}
    </ol>
  );
}
