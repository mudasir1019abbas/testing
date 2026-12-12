import Link from "next/link";

// A slow scrolling strip of the latest blog titles. Items are shown twice so the
// loop looks seamless. Pauses on hover, and stays still for visitors who prefer reduced motion.
export default function LatestMarquee({ items }) {
  if (!items || items.length === 0) return null;

  const row = (copy) =>
    items.map((item) => (
      <Link key={`${copy}-${item.slug}`} href={item.href} className="marquee-item" aria-hidden={copy === "b" ? "true" : undefined} tabIndex={copy === "b" ? -1 : undefined}>
        {item.title}
      </Link>
    ));

  return (
    <section aria-label="Latest blog posts" className="marquee bg-navy-800 text-white">
      <div className="marquee-track">
        <div className="marquee-group">{row("a")}</div>
        <div className="marquee-group" aria-hidden="true">{row("b")}</div>
      </div>
    </section>
  );
}
