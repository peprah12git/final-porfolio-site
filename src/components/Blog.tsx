import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { usePosts, formatDate } from "../lib/posts";

export const PostList = ({ limit }: { limit?: number }) => {
  const state = usePosts();
  if (state.status === "loading") return <p className="label mt-10">Loading posts…</p>;
  if (state.status === "error") return <p className="mt-10 text-muted">Couldn't load posts right now. Please try again later.</p>;
  const list = limit ? state.data.slice(0, limit) : state.data;
  if (!list.length) return <p className="mt-10 text-muted">No posts yet.</p>;
  return (
    <ul className="mt-10 divide-y divide-line border-y border-line">
      {list.map((post) => (
        <li key={post.slug}>
          <a href={`#/blog/${post.slug}`} className="group grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-8">
            <span className="label pt-1">{formatDate(post.date)}</span>
            <span>
              <span className="text-xl font-semibold tracking-tight transition group-hover:text-accent">{post.title}</span>
              <span className="mt-1 block text-muted">{post.summary}</span>
              {post.tags.length > 0 && <span className="label mt-3 block">{post.tags.join(" / ")}</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
};

const Blog = () => (
  <section id="blog" className="border-t border-line py-24">
    <div className="container-page">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="section-title">Writing</h2>
        <a href="#/blog" className="inline-flex items-center gap-1.5 text-sm font-medium transition hover:text-accent">
          All posts <ArrowRight className="h-4 w-4" />
        </a>
      </Reveal>
      <PostList limit={3} />
    </div>
  </section>
);

export default Blog;
