"use client";

import { useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { Table, TableRow, TableHeader, TableCell } from "@tiptap/extension-table";
import TextAlign from "@tiptap/extension-text-align";
import { Placeholder } from "@tiptap/extensions";
import { api } from "@/lib/api";
import { Chart } from "@/components/panel/ChartExtension";
import { parseItems } from "@/lib/chartHtml";

// Image with an inline caption. The caption is typed right under the picture in the editor,
// and it is saved as data-caption on the <img> tag. The public page shows it under the image.
const CaptionImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      caption: {
        default: "",
        parseHTML: (el) => el.getAttribute("data-caption") || "",
        renderHTML: (attrs) => (attrs.caption ? { "data-caption": attrs.caption } : {}),
      },
    };
  },
  addNodeView() {
    return ({ node, getPos, editor }) => {
      let current = node;
      const dom = document.createElement("figure");
      dom.className = "article-figure";
      const img = document.createElement("img");
      const caption = document.createElement("figcaption");
      caption.contentEditable = "true";
      caption.dataset.placeholder = "Type a caption under the image (optional)";
      caption.style.outline = "none";
      caption.style.minHeight = "1.25rem";
      caption.style.cursor = "text";

      const paint = (attrs) => {
        img.src = attrs.src;
        img.alt = attrs.alt || "";
        if (document.activeElement !== caption) caption.textContent = attrs.caption || "";
      };
      paint(node.attrs);

      // Save the caption when the user leaves the caption line or presses Enter
      const save = () => {
        const pos = getPos();
        if (typeof pos !== "number") return;
        const text = caption.textContent.trim().slice(0, 200);
        if (text === (current.attrs.caption || "")) return;
        editor.view.dispatch(editor.state.tr.setNodeMarkup(pos, undefined, { ...current.attrs, caption: text }));
      };
      caption.addEventListener("blur", save);
      caption.addEventListener("keydown", (event) => {
        event.stopPropagation(); // typing here must not trigger editor shortcuts
        if (event.key === "Enter") {
          event.preventDefault();
          caption.blur();
        }
      });

      dom.append(img, caption);
      return {
        dom,
        update: (updated) => {
          if (updated.type.name !== this.name) return false;
          current = updated;
          paint(updated.attrs);
          return true;
        },
        // Keep clicks and typing in the caption inside the caption, not the editor
        stopEvent: (event) => caption.contains(event.target),
        ignoreMutation: (mutation) => caption.contains(mutation.target),
      };
    };
  },
});

// One toolbar button (defined outside the editor so it is not re-created on every key press)
const Btn = ({ label, title, onClick, active = false, disabled = false }) => (
  <button
    type="button"
    title={title || label}
    aria-label={title || label}
    aria-pressed={active}
    disabled={disabled}
    onMouseDown={(event) => event.preventDefault()} // keep the text selection
    onClick={onClick}
    className={`cursor-pointer rounded-md px-2.5 py-1.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
      active ? "bg-maroon-700 text-white" : "text-navy-800 hover:bg-maroon-50"
    }`}
  >
    {label}
  </button>
);
const Divider = () => <span className="mx-1 h-6 w-px bg-slate-200" aria-hidden="true" />;

// Rich text editor (Tiptap) used for blog and news articles.
//   value:    starting HTML
//   onChange: called with the new HTML whenever the text changes
//   dir:      "rtl" for Urdu
export default function RichTextEditor({ value, onChange, dir = "ltr", placeholder = "Start writing..." }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [chartForm, setChartForm] = useState(null); // null = form closed

  const editor = useEditor({
    // StarterKit already includes headings, lists, quotes, bold/italic/underline and links
    extensions: [
      StarterKit.configure({ link: { openOnClick: false } }),
      CaptionImage,
      Chart,
      Table,
      TableRow,
      TableHeader,
      TableCell,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder }),
    ],
    content: value || "",
    immediatelyRender: false, // needed with Next.js server rendering
    shouldRerenderOnTransaction: true, // keeps the toolbar buttons in sync
    editorProps: {
      attributes: { class: "article-body tiptap px-4 py-3", dir },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  if (!editor) return <div className="h-72 animate-pulse rounded-lg bg-slate-100" />;

  const addLink = () => {
    const previous = editor.getAttributes("link").href || "https://";
    const url = window.prompt("Link address (leave empty to remove the link)", previous);
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    if (!/^(https?:\/\/|mailto:|tel:)/i.test(url.trim())) {
      setMessage("Links must start with https://, mailto: or tel:");
      return;
    }
    setMessage("");
    editor.chain().focus().extendMarkRange("link").setLink({ href: url.trim() }).run();
  };

  const addImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploading(true);
    setMessage("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", "blog");
      const { media } = await api("/admin/media", { method: "POST", body: formData });
      editor.chain().focus().setImage({ src: media.url, alt: file.name.replace(/\.[^.]+$/, "") }).run();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setUploading(false);
    }
  };

  const insertChart = () => {
    // one "Label | value" per line; saved in the article as items joined with ";"
    const rows = chartForm.lines.split("\n").flatMap((line) => parseItems(line.replace(/;/g, ",")));
    const items = rows.map((row) => `${row.label} | ${row.value}`).join(";");
    if (!items) {
      setMessage("Type at least one line like: Sindh | 0.28");
      return;
    }
    setMessage("");
    editor.chain().focus().insertChart({ chart: chartForm.chart, title: chartForm.title.trim(), note: chartForm.note.trim(), items }).run();
    setChartForm(null);
  };

  const run = () => editor.chain().focus();

  return (
    <div className="overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:border-maroon-700 focus-within:ring-2 focus-within:ring-maroon-700/20">
      <div className="sticky top-14 z-10 flex flex-wrap items-center gap-0.5 border-b border-slate-200 bg-slate-50 p-1.5 lg:top-0" dir="ltr">
        <Btn label="B" title="Bold" active={editor.isActive("bold")} onClick={() => run().toggleBold().run()} />
        <Btn label="I" title="Italic" active={editor.isActive("italic")} onClick={() => run().toggleItalic().run()} />
        <Btn label="U" title="Underline" active={editor.isActive("underline")} onClick={() => run().toggleUnderline().run()} />
        <Divider />
        <Btn label="H2" title="Heading" active={editor.isActive("heading", { level: 2 })} onClick={() => run().toggleHeading({ level: 2 }).run()} />
        <Btn label="H3" title="Sub-heading" active={editor.isActive("heading", { level: 3 })} onClick={() => run().toggleHeading({ level: 3 }).run()} />
        <Divider />
        <Btn label="• List" title="Bullet list" active={editor.isActive("bulletList")} onClick={() => run().toggleBulletList().run()} />
        <Btn label="1. List" title="Numbered list" active={editor.isActive("orderedList")} onClick={() => run().toggleOrderedList().run()} />
        <Btn label="Quote" title="Quote" active={editor.isActive("blockquote")} onClick={() => run().toggleBlockquote().run()} />
        <Divider />
        <Btn label="Left" title="Align left" active={editor.isActive({ textAlign: "left" })} onClick={() => run().setTextAlign("left").run()} />
        <Btn label="Center" title="Align center" active={editor.isActive({ textAlign: "center" })} onClick={() => run().setTextAlign("center").run()} />
        <Btn label="Right" title="Align right" active={editor.isActive({ textAlign: "right" })} onClick={() => run().setTextAlign("right").run()} />
        <Divider />
        <Btn label="Link" title="Add or edit link" active={editor.isActive("link")} onClick={addLink} />
        <Btn label={uploading ? "Uploading..." : "Image"} title="Insert image" disabled={uploading} onClick={() => fileRef.current?.click()} />
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={addImage} className="sr-only" />
        <Btn label="Table" title="Insert table (3 x 3)" onClick={() => run().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} />
        {editor.isActive("table") && (
          <>
            <Btn label="+ Row" title="Add row below" onClick={() => run().addRowAfter().run()} />
            <Btn label="+ Column" title="Add column on the right" onClick={() => run().addColumnAfter().run()} />
            <Btn label="- Row" title="Delete row" onClick={() => run().deleteRow().run()} />
            <Btn label="- Column" title="Delete column" onClick={() => run().deleteColumn().run()} />
            <Btn label="Delete table" title="Delete the whole table" onClick={() => run().deleteTable().run()} />
          </>
        )}
        <Btn label="Chart" title="Insert a chart or progress bar" active={Boolean(chartForm)} onClick={() => setChartForm(chartForm ? null : { chart: "bar", title: "", note: "", lines: "" })} />
        <Divider />
        <Btn label="Undo" disabled={!editor.can().undo()} onClick={() => run().undo().run()} />
        <Btn label="Redo" disabled={!editor.can().redo()} onClick={() => run().redo().run()} />
      </div>

      {chartForm && (
        <div className="space-y-2 border-b border-slate-200 bg-slate-50 p-3 text-sm" dir="ltr">
          <select value={chartForm.chart} onChange={(e) => setChartForm({ ...chartForm, chart: e.target.value })} className="rounded border border-slate-300 px-2 py-1">
            <option value="bar">Bar chart (scaled to the biggest value)</option>
            <option value="progress">Progress bars (0 to 100%)</option>
            <option value="ring">Ring (one percentage)</option>
          </select>
          <input placeholder="Chart title" value={chartForm.title} onChange={(e) => setChartForm({ ...chartForm, title: e.target.value })} className="w-full rounded border border-slate-300 px-2 py-1" />
          <textarea
            rows={4}
            placeholder={"One item per line: Label | value\nSindh | 0.28\nBalochistan | 0.175"}
            value={chartForm.lines}
            onChange={(e) => setChartForm({ ...chartForm, lines: e.target.value })}
            className="w-full rounded border border-slate-300 px-2 py-1"
          />
          <input placeholder="Note or source (optional)" value={chartForm.note} onChange={(e) => setChartForm({ ...chartForm, note: e.target.value })} className="w-full rounded border border-slate-300 px-2 py-1" />
          <button type="button" onClick={insertChart} className="rounded bg-maroon-700 px-3 py-1 font-semibold text-white">Insert</button>
          <button type="button" onClick={() => setChartForm(null)} className="px-3 py-1">Cancel</button>
        </div>
      )}

      <EditorContent editor={editor} />
      {message && <p role="alert" className="border-t border-slate-200 bg-red-50 px-4 py-2 text-xs text-red-700">{message}</p>}
    </div>
  );
}
