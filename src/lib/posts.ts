import { useEffect, useState } from "react";

// Posts are written on dev.to and pulled in here through its public API.
// Set your dev.to username here, or via VITE_DEVTO_USERNAME in a .env file / Vercel env vars.
export const DEVTO_USERNAME: string = import.meta.env.VITE_DEVTO_USERNAME ?? "peprah12git";

const API = "https://dev.to/api/articles";

export interface PostSummary {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  url: string;
}

export interface Post extends PostSummary {
  html: string;
}

interface DevToArticle {
  slug: string;
  title: string;
  published_at: string;
  description: string;
  tag_list: string[] | string;
  url: string;
  body_html?: string;
}

const toSummary = (a: DevToArticle): PostSummary => ({
  slug: a.slug,
  title: a.title,
  date: a.published_at,
  summary: a.description,
  tags: Array.isArray(a.tag_list) ? a.tag_list : a.tag_list.split(",").map((t) => t.trim()).filter(Boolean),
  url: a.url,
});

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`dev.to responded ${res.status}`);
  return res.json();
}

let listCache: Promise<PostSummary[]> | undefined;
const fetchPosts = () =>
  (listCache ??= getJson<DevToArticle[]>(`${API}?username=${DEVTO_USERNAME}&per_page=30&state=all`)
    .then((list) => list.map(toSummary))
    .catch((e) => {
      listCache = undefined; // allow a retry next time
      throw e;
    }));

const fetchPost = async (slug: string): Promise<Post> => {
  const a = await getJson<DevToArticle>(`${API}/${DEVTO_USERNAME}/${slug}`);
  return { ...toSummary(a), html: a.body_html ?? "" };
};

export type Loadable<T> = { status: "loading" } | { status: "error" } | { status: "ready"; data: T };

function useLoad<T>(load: () => Promise<T>, key: string): Loadable<T> {
  const [state, setState] = useState<Loadable<T>>({ status: "loading" });
  useEffect(() => {
    let cancelled = false;
    setState({ status: "loading" });
    load().then(
      (data) => !cancelled && setState({ status: "ready", data }),
      () => !cancelled && setState({ status: "error" })
    );
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return state;
}

export const usePosts = () => useLoad(fetchPosts, "list");
export const usePost = (slug: string) => useLoad(() => fetchPost(slug), slug);

export const formatDate = (date: string) =>
  date ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
