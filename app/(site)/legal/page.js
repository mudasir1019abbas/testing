import Link from "next/link";
import { legalDocuments } from "@/data/legal";

export const metadata = { title: "Legal | Ajrak Impex", description: "Terms, privacy, refund, disclaimer, copyright and cookie information for Ajrak Impex." };

const pages = [
  ["privacy-policy", legalDocuments.privacy.title],
  ["terms-of-service", legalDocuments.terms.title],
  ["refund-policy", legalDocuments.refund.title],
  ["disclaimer", legalDocuments.disclaimer.title],
  ["copyright", legalDocuments.copyright.title],
  ["cookie-policy", legalDocuments.cookies.title],
];

export default function LegalIndex() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-extrabold text-navy-800 sm:text-4xl">Legal</h1>
        <ul className="mt-8 space-y-3">
          {pages.map(([slug, title]) => (
            <li key={slug}>
              <Link href={`/${slug}`} className="font-semibold text-maroon-700 hover:underline">{title}</Link>
            </li>
          ))}
        </ul>

        <section id="company-information" className="mt-12 scroll-mt-24">
          <h2 className="text-xl font-bold text-navy-800">Company information</h2>
          <div className="mt-3 space-y-2 leading-7 text-slate-600">
            <p>Ajrak Impex International (SMC-Private) Limited</p>
            <p>SECP Reg#: 0360593 &middot; KCCI Reg#: 081003</p>
            <p>Head Office: Gulshan-e-Hadeed Phase 2, Bin Qasim Town Road, Karachi</p>
            <p>Branch Office: Beside A-Zee Foods, Mirwah Canal Road, Khairpur Mirs</p>
            <p>Phone: +92-300-5310821 &middot; Email: info@ajrakimpex.com</p>
          </div>
        </section>
      </div>
    </section>
  );
}
