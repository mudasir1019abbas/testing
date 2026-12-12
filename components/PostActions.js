"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Comment, Heart } from "@/components/Icons";
import ShareButton from "@/components/ShareButton";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { loadEngagement } from "@/lib/engagementClient";

// Like, comment and share buttons, used on blog/news cards and on article pages.
//   postKey: "blog:my-slug" or "news:my-slug"
//   path:    page of the article (shared, and used for the "comments" link)
export default function PostActions({ postKey, path, title, description = "", variant = "card", labels }) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState({ likes: 0, comments: 0, liked: false });
  const [busy, setBusy] = useState(false);

  // Load the counts (and whether this user already liked the article)
  useEffect(() => {
    let active = true;
    loadEngagement(postKey)
      .then((data) => active && data && setState(data))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [postKey]);

  const toggleLike = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (authLoading || busy) return;
    if (!isAuthenticated) {
      router.push(`/login?from=${encodeURIComponent(pathname)}`);
      return;
    }

    const before = state;
    setBusy(true);
    // Update the screen straight away, undo it if the server says no
    setState({ ...state, liked: !state.liked, likes: state.likes + (state.liked ? -1 : 1) });
    try {
      const data = await api("/engagement/like", { method: "POST", body: { key: postKey } });
      setState(data);
    } catch {
      setState(before);
    } finally {
      setBusy(false);
    }
  };

  const big = variant === "detail";
  const button = `inline-flex items-center rounded-full border font-semibold transition ${
    big ? "gap-2 px-4 py-2 text-sm" : "gap-1.5 px-3 py-1.5 text-xs"
  }`;
  const icon = big ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={toggleLike}
        aria-pressed={state.liked}
        aria-label={`${state.liked ? "Unlike" : "Like"} ${title}`}
        title={isAuthenticated ? undefined : "Log in to like"}
        className={`${button} cursor-pointer ${
          state.liked
            ? "border-maroon-200 bg-maroon-50 text-maroon-700"
            : "border-slate-200 bg-white text-navy-800 hover:border-maroon-200 hover:bg-maroon-50 hover:text-maroon-700"
        }`}
      >
        <Heart className={icon} fill={state.liked ? "currentColor" : "none"} />
        <span>{state.likes}</span>
      </button>

      <Link
        href={`${path}#comments`}
        aria-label={`Comments on ${title}`}
        className={`${button} border-slate-200 bg-white text-navy-800 hover:border-maroon-200 hover:bg-maroon-50 hover:text-maroon-700`}
      >
        <Comment className={icon} />
        <span>{state.comments}</span>
      </Link>

      <ShareButton path={path} title={title} description={description} variant={variant} labels={labels} />
    </div>
  );
}
