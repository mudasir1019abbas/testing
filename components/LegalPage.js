import Link from "next/link";
import { LEGAL_UPDATED } from "@/data/legal";
import { TERMS_VERSION } from "@/lib/terms";

// Shared layout for the legal pages: title, date, and numbered sections.
export default function LegalPage({ doc }) {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <Link href="/legal" className="font-semibold text-maroon-700 hover:underline">Legal</Link> / {doc.title}
        </nav>
        <h1 className="mt-3 text-3xl font-extrabold text-navy-800 sm:text-4xl">{doc.title}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {LEGAL_UPDATED} · Version {TERMS_VERSION}</p>
        {doc.intro && <p className="mt-6 leading-7 text-slate-600">{doc.intro}</p>}

        <div className="mt-8 space-y-8">
          {doc.sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-bold text-navy-800">{section.title}</h2>
              <div className="mt-3 space-y-3 leading-7 text-slate-600">
                {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
                {section.list && (
                  <ul className="list-disc space-y-2 pl-6">
                    {section.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
