interface ApiRequest {
  method?: string;
  query: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  setHeader(name: string, value: string): void;
  status(code: number): ApiResponse;
  json(body: unknown): void;
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const username = req.query.username ?? "peprah12git";
  if (typeof username !== "string" || !/^[a-zA-Z0-9_-]+$/.test(username)) {
    res.status(400).json({ error: "Invalid Dev.to username" });
    return;
  }

  const query = new URLSearchParams({
    username,
    per_page: "30",
    state: "all",
  });

  try {
    const upstream = await fetch(`https://dev.to/api/articles?${query}`, { cache: "no-store" });
    if (!upstream.ok) {
      res.status(upstream.status).json({ error: `Dev.to responded ${upstream.status}` });
      return;
    }

    res.status(200).json(await upstream.json());
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown upstream error";
    res.status(502).json({ error: `Failed to fetch Dev.to articles: ${message}` });
  }
}
