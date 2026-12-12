import { Node } from "@tiptap/core";
import { chartToHtml } from "@/lib/chartHtml";

const attr = (name, fallback = "") => ({
  default: fallback,
  parseHTML: (el) => el.getAttribute(`data-${name}`) || fallback,
  renderHTML: () => ({}), // all attributes are written in renderHTML below
});

// A chart block for articles. It is one solid block (not editable text).
// Saved as <div data-chart="bar" data-title data-note data-items></div>.
export const Chart = Node.create({
  name: "chart",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return { chart: attr("chart", "bar"), title: attr("title"), note: attr("note"), items: attr("items") };
  },
  parseHTML() {
    return [{ tag: "div[data-chart]" }];
  },
  renderHTML({ node }) {
    const { chart, title, note, items } = node.attrs;
    return ["div", { "data-chart": chart, "data-title": title, "data-note": note, "data-items": items }];
  },

  // Preview inside the editor, drawn with the same helper as the website, plus a Remove button
  addNodeView() {
    return ({ node, getPos, editor }) => {
      const dom = document.createElement("div");
      dom.className = "chart-wrap";
      dom.contentEditable = "false";

      const preview = document.createElement("div");
      const draw = (n) => (preview.innerHTML = chartToHtml({ kind: n.attrs.chart, ...n.attrs }));
      draw(node);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Remove chart";
      remove.className = "chart-remove";
      remove.onclick = () => editor.chain().focus().setNodeSelection(getPos()).deleteSelection().run();

      dom.append(preview, remove);
      return {
        dom,
        update: (updated) => (updated.type.name === "chart" ? (draw(updated), true) : false),
      };
    };
  },

  addCommands() {
    return {
      // Insert after the current selection (never replace it), and add an empty paragraph
      // below so the next chart is added instead of swapping this one.
      insertChart: (attrs) => ({ state, commands }) =>
        commands.insertContentAt(state.selection.to, [{ type: "chart", attrs }, { type: "paragraph" }]),
    };
  },
});
