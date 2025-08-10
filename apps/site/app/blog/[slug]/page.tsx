import { notFound } from "next/navigation";
import { ContentClient } from "@/lib/cms/content-client";

export default async function BlogPostPage({ params: { slug } }: { params: { slug: string } }) {
  const post = await ContentClient.getPostBySlug(slug, "uk");
  if (!post) return notFound();

  return (
    <main className="container">
      <article className="card">
        <h1>{post.title}</h1>
        <p style={{opacity:.8}}>{new Date(post.publishedAt).toLocaleDateString("uk-UA")}</p>
        {post.cover && <img src={post.cover} alt="" style={{width:"100%", borderRadius:16, border:"1px solid var(--border)", marginTop:12}} />}
        <div style={{marginTop: 16, whiteSpace: "pre-wrap"}}>{post.body}</div>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify({
          "@context":"https://schema.org",
          "@type":"Article",
          "headline": post.title,
          "datePublished": post.publishedAt,
          "image": post.cover ? [post.cover] : []
        })}}
      />
    </main>
  );
}
