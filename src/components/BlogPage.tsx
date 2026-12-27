import { ArrowLeft } from "lucide-react";
import { PostList } from "./Blog";
import { usePost, formatDate } from "../lib/posts";

const PostView = ({ slug }: { slug: string }) => {
  const state = usePost(slug);
  if (state.status === "loading") return <p className="label mt-10">Loading…</p>;
  if (state.status === "error") return <p className="mt-10 text-muted">Post not found.</p>;
  const post = state.data;
  return (
    <article className="mx-auto mt-10 max-w-2xl">
      <p className="label">
        {formatDate(post.date)}
        {post.tags.length > 0 && ` · ${post.tags.join(" / ")}`}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{post.title}</h1>
      <div className="post-body mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
};

const BlogPage = ({ slug }: { slug?: string }) => {
  return (
    <div className="container-page pb-24 pt-32">
      <a href={slug ? "#/blog" : "#"} className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> {slug ? "All posts" : "Home"}
      </a>

      {!slug && (
        <>
          <h1 className="section-title mt-6">Blog</h1>
          <PostList />
        </>
      )}

      {slug && <PostView slug={slug} />}
    </div>
  );
};

export default BlogPage;
