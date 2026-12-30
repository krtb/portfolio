import { type PageProps, localeOf, localPath, alternates } from "@/i18n/locale";
import { translator } from "@/i18n/translate";
import Link from "next/link";
import { posts } from "@/data/posts";

export async function generateMetadata({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return { title: "Blog, Kurt Bauer", description: t("Notes from Kurt Bauer on designing, building and testing software."),
    alternates: alternates(locale, "/blog") };
}

export default async function Blog({ params }: PageProps) {
  const locale = localeOf(await params);
  const t = translator(locale);
  return (
    <>
      <h1>Blog</h1>
      <div className="blog-list">
        {posts.map(post => (
          <article className="blog-entry" key={post.href}>
            <div>
              <p className="post-meta">{t("Post")} {post.number} · <time dateTime={post.date}>{t(post.displayDate)}</time></p>
              <h2><Link href={localPath(locale, post.href)}>{t(post.title)}</Link></h2>
              <p>{t(post.description)}</p>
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
