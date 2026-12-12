import Link from "next/link";
import Logo from "@/components/Logo";
import { footerSitemap as sitemap, footerSocialLinks as socialLinks } from "@/data/navigation";

// Year is baked in at build time — fine for a static value.
const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="ajrak-pattern-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-8 md:grid-cols-3 lg:px-12">
        <div>
          <Logo light />
          <p className="mt-4 text-sm font-semibold text-white/90">Ajrak Impex International (SMC-Private) Limited</p>
          <p className="mt-1 text-xs text-white/65">SECP Reg#: 0360593,   KCCI Reg#: 081003</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            Helping young professionals import, invest, and grow in global trade.
          </p>
          <div className="mt-4 flex gap-3">
            {socialLinks.map(({ label, icon: Icon, href }) => {
              const className = "flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition hover:bg-white hover:text-navy-800";
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={`Ajrak Impex on ${label}`}
                  className={className}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ) : (
                <span
                  key={label}
                  role="img"
                  aria-label={`${label} link not provided`}
                  title={label}
                  className={className}
                >
                  <Icon className="h-5 w-5" />
                </span>
              );
            })}
          </div>
        </div>

        <div className="text-sm text-white/75">
          <h3 className="font-bold uppercase tracking-widest text-white/90">Contact</h3>
          <p className="mt-4"><strong className="text-white">Head Office:</strong> Gulshan-e-Hadeed Phase 2, Bin Qasim Town Road, Karachi</p>
          <p className="mt-3"><strong className="text-white">Branch Office:</strong> Beside A-Zee Foods, Mirwah Canal Road,Khairpur Mirs</p>
          <a href="tel:+923005310821" className="mt-3 block hover:text-white">+92-300-5310821</a>
          <a href="mailto:ajrakimpex@gmail.com" className="mt-1 block hover:text-white">info@ajrakimpex.com</a>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/90">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/75">
            {sitemap.map((item) => (
              <li key={item.label}>
                <Link href={item.to} className="transition-colors hover:text-white hover:underline">{item.label}</Link>
              </li>
            ))}
            <li><Link href="/terms-of-service" className="transition-colors hover:text-white hover:underline">Terms of Service</Link></li>
            <li><Link href="/privacy-policy" className="transition-colors hover:text-white hover:underline">Privacy Policy</Link></li>
            <li><Link href="/refund-policy" className="transition-colors hover:text-white hover:underline">Refund &amp; Shipping</Link></li>
            <li><Link href="/disclaimer" className="transition-colors hover:text-white hover:underline">Disclaimer</Link></li>
            <li><Link href="/copyright" className="transition-colors hover:text-white hover:underline">Copyright</Link></li>
            <li><Link href="/cookie-policy" className="transition-colors hover:text-white hover:underline">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="bg-maroon-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 px-6 py-3 text-xs text-white/85 sm:flex-row sm:px-8 lg:px-12">
          <p>&copy; {currentYear} Ajrak Impex International. All rights reserved.</p>
          <p>Import &bull; Invest &bull; Grow</p>
        </div>
      </div>
    </footer>
  );
}
