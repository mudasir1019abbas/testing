"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Trash } from "@/components/Icons";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";

const formatDate = (value) =>
  new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

// Comment list + form at the bottom of an article. Only logged-in users can write.
export default function CommentsSection({ postKey }) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const pathname = usePathname();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await api(`/comments?key=${encodeURIComponent(postKey)}`);
      setComments(data.comments);
    } catch {
      /* comments are optional, the article still works without them */
    }
  }, [postKey]);

  useEffect(() => {
    load();
  }, [load, isAuthenticated]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      await api("/comments", { method: "POST", body: { key: postKey, body: text } });
      setText("");
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await api(`/comments/${id}`, { method: "DELETE" });
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section id="comments" dir="ltr" lang="en" className="mt-12 scroll-mt-24 border-t border-slate-100 pt-8">
      <h2 className="text-xl font-extrabold text-navy-800">Comments ({comments.length})</h2>

      {isAuthenticated ? (
        <form onSubmit={submit} className="mt-4">
          <label htmlFor="comment-text" className="sr-only">Write a comment</label>
          <textarea
            id="comment-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={3}
            maxLength={1000}
            placeholder="Share your thoughts..."
            className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-maroon-700 focus:ring-2 focus:ring-maroon-700/20"
          />
          {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-500">{text.length}/1000</span>
            <button
              type="submit"
              disabled={sending || text.trim().length < 2}
              className="rounded-md bg-maroon-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-maroon-800 disabled:opacity-50"
            >
              {sending ? "Posting..." : "Post comment"}
            </button>
          </div>
        </form>
      ) : (
        !authLoading && (
          <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
            <Link href={`/login?from=${encodeURIComponent(pathname)}`} className="font-semibold text-maroon-700 hover:underline">
              Log in
            </Link>{" "}
            or{" "}
            <Link href={`/signup?from=${encodeURIComponent(pathname)}`} className="font-semibold text-maroon-700 hover:underline">
              create an account
            </Link>{" "}
            to join the conversation.
          </p>
        )
      )}

      <ul className="mt-6 space-y-4">
        {comments.map((comment) => (
          <li key={comment.id} className="rounded-lg border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-navy-800">{comment.name}</p>
                <p className="text-xs text-slate-500">{formatDate(comment.createdAt)}</p>
              </div>
              {comment.canDelete && (
                <button
                  type="button"
                  onClick={() => remove(comment.id)}
                  aria-label="Delete comment"
                  className="cursor-pointer rounded p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="mt-2 whitespace-pre-line break-words text-sm leading-6 text-slate-700">{comment.body}</p>
          </li>
        ))}
        {comments.length === 0 && <li className="text-sm text-slate-500">No comments yet. Be the first to comment.</li>}
      </ul>
    </section>
  );
}
