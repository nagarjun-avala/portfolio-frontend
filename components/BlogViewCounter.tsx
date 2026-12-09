"use client";
import { useEffect } from "react";

/**
 * Counts one view of a blog post per browser session. Renders nothing and
 * never affects the page if the request fails.
 */
export default function BlogViewCounter({ id }: { id: string }) {
  useEffect(() => {
    const key = `blog_viewed_${id}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      return; // storage unavailable: skip rather than count every reload
    }
    const apiBase = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api").replace(/\/$/, "");
    fetch(`${apiBase}/portfolio/blogs/${encodeURIComponent(id)}/view`, { method: "POST", keepalive: true }).catch(() => {});
  }, [id]);

  return null;
}
