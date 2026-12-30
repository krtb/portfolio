import Link from "next/link";
import { posts } from "@/data/posts";

export const metadata = {
  title: "Blog, Kurt Bauer",
  description: "Notes from Kurt Bauer on designing, building and testing software.",
};

export default function Blog() {
  return (
    <>
      <h1>Blog</h1>
      <div className="blog-list">
        {posts.map(post => (
          <article className="blog-entry" key={post.href}>
            <div>
              <p className="post-meta">Post {post.number} · <time dateTime={post.date}>{post.displayDate}</time></p>
              <h2><Link href={post.href}>{post.title}</Link></h2>
              <p>{post.description}</p>
            </div>
            {post.number === "01" && (
              <div aria-hidden="true" className="opal-cover">
                <span className="opal-type">Opal</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
