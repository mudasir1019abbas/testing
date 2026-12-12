import ImageBox from "@/components/ImageBox";
import Reveal from "@/components/Reveal";
import { Button, SectionTitle } from "@/components/UI";
import HomeProductCarousel from "@/components/HomeProductCarousel";
import { getCatalog } from "@/lib/catalog";
import { getBlogCards } from "@/lib/content";
import LatestMarquee from "@/components/LatestMarquee";
import HomeBanner from "@/components/HomeBanner";
import { getHomeBanner } from "@/lib/banner";
import {
  Arrow,
  Globe,
  Truck,
} from "@/components/Icons";
import { shippingContainers } from "@/data/images";
import { homePaths as paths, homeSteps as steps, homeReasons as reasons, branchSocialLinks } from "@/data/home";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
});

export default async function Home() {
  const [productCategories, blogCards, banner] = await Promise.all([getCatalog(), getBlogCards(), getHomeBanner()]);
  const latestPosts = blogCards.slice(0, 8).map((post) => ({
    slug: post.slug,
    title: post.title_en,
    href: `/en/blog/${post.slug}`,
  }));
  return (
    <>
      <HomeBanner banner={banner} />
      <LatestMarquee items={latestPosts} />
      <section className="relative overflow-hidden text-white">
        <div className="mx-auto grid min-[769px]:grid-cols-2">
          <div
            id="bg-issue"
            className="bg-navy-700 containers-background animate-fade-up flex flex-col justify-center px-4 py-14 sm:px-6 md:py-20 lg:px-8"
            style={{ "--hero-image": `url("${shippingContainers.src}")` }}
          >
            <p
              id="bussiness-goal"
              className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold uppercase tracking-[0.25em] text-white/70"
            >
              {["Ajrak", "Impex", "International"].map((word) => (
                <span key={word} className="inline-flex items-center gap-2">
                  <span>{word}</span>
                </span>
              ))}
            </p>
            <h1 className="mt-4 max-w-3xl text-left text-[clamp(2rem,2.75vw,2.75rem)] font-extrabold leading-[1.1] tracking-tight">
              <span>Trade Between Pakistan, China and the Middle East,</span>
              <span className="block">Handled End to End.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-7 text-white/80">
             We  sources and ships machinery, electronics, consumer
              goods, and industrial chemicals for buyers and sellers in
              Pakistan, with paperwork, freight, and clearance managed from its China, Middle East and Pakistan Offices.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                href="/contact"
                className="min-h-12 w-full px-6 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-800 sm:w-auto"
              >
                Contact Our Team <Arrow className="h-4 w-4" />
              </Button>
              <Button
                href="#trade-routes"
                variant="light"
                className="min-h-12 w-full px-6 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-800 sm:w-auto"
              >
                Explore Trade Routes <Arrow className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative hidden min-h-72 animate-fade-up min-[769px]:block sm:min-h-96 md:min-h-full">
            <ImageBox
              src={shippingContainers}
              alt="Shipping containers"
              priority
              sizes="50vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="trade-routes" className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Our trade routes"
            title="Trade between Pakistan, China and the Middle East, handled end to end."
            subtitle="Ajrak Impex sources and ships machinery, electronics, consumer goods, and industrial chemicals for buyers and sellers in Pakistan, with paperwork, freight, and clearance managed from its Karachi office."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-xl bg-navy-800 p-6 text-white shadow-sm sm:p-8">
                <Globe className="h-9 w-9 text-white/80" />
                <h3 className="mt-4 text-2xl font-extrabold">
                  China to Pakistan
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-white/85">
                  <li>
                    Direct sourcing from manufacturers and wholesale markets.
                  </li>
                  <li>
                    Machinery, electronics, gadgets, toys, footwear, and home
                    goods.
                  </li>
                  <li>Quotations according to required quantities.</li>
                </ul>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="h-full rounded-xl bg-maroon-700 p-6 text-white shadow-sm sm:p-8">
                <Truck className="h-9 w-9 text-white/80" />
                <h3 className="mt-4 text-2xl font-extrabold">
                  Middle East and Pakistan
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-white/85">
                  <li>
                    Trade with Gulf and regional partners in both directions.
                  </li>
                  <li>Consumer items, jewelry, and chemicals.</li>
                  <li>Documentation prepared for shipments.</li>
                </ul>
              </article>
            </Reveal>
          </div>
          <div className="mt-7 text-center">
            <Button href="/contact">
              Discuss Your Trade Requirement <Arrow className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section id="khairpur-branch" className="ajrak-pattern py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr] lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-maroon-700">
              Khairpur Mirs Branch
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-800">
              Supporting Local Businesses and New Ideas
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              The new branch supports new business ideas and existing
              businesses, including e-commerce and online businesses. It aims to
              help small businesses, vendors, investors, and young talent
              explore opportunities for business growth and scaling.
            </p>
            <p className="mt-5 font-semibold text-navy-800">
              Follow our channels for information and updates:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {branchSocialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={`Ajrak Impex on ${label}`}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-800/20 bg-white text-navy-800 transition hover:border-maroon-700 hover:bg-maroon-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon-700 focus-visible:ring-offset-2"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal
            direction="right"
            className="flex flex-col justify-center rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8"
          >
            <h3 className="text-xl font-extrabold text-navy-800">
              Growing With the Community
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
              <li>Developing new business ideas.</li>
              <li>Supporting existing businesses and vendors.</li>
              <li>Encouraging e-commerce and online business.</li>
              <li>
                Connecting small businesses, investors, and young talent with
                growth opportunities.
              </li>
            </ul>
            <Button href="/contact" className="mt-6 self-start">
              Contact Our Team <Arrow className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Explore our range"
            title="Products for Every Need"
            subtitle="Explore machinery, electronics, gaming gadgets, accessories, toys, travel items, footwear, home goods, kitchen products, jewelry and industrial chemicals."
          />
          <HomeProductCarousel categories={productCategories} />
          <div className="mt-7 text-center">
            <Button href="/products" variant="outline">
              View All Categories <Arrow className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <section className="ajrak-pattern py-14" id="layers-to-work">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Find your starting point"
            title="Three Ways to Grow With Us"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {paths.map((path, index) => (
              <Reveal key={path.title} delay={index * 100}>
                <article className="flex h-full flex-col rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                  <p className="text-sm font-bold uppercase tracking-wider text-maroon-700">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-navy-800">
                    {path.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                    {path.text}
                  </p>
                  <Button href={path.to} className="mt-5 self-start">
                    {path.action} <Arrow className="h-4 w-4" />
                  </Button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="A clear way forward"
            title="Built for Beginners. Backed by Process."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 80}>
                <div className="h-full rounded-xl bg-slate-50 p-5 text-center ring-1 ring-slate-100">
                  <Icon className="mx-auto h-9 w-9 text-maroon-700" />
                  <h3 className="mt-3 font-bold text-navy-800">{title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal direction="left">
            <h2 className="text-2xl font-extrabold text-navy-800 sm:text-3xl">
              Made for Young, Ambitious Minds
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Fresh graduates, early-career professionals, and first-time
              entrepreneurs. If you&apos;re curious about trade and ready to
              learn, you belong here.
            </p>
          </Reveal>
          <Reveal
            direction="right"
            className="rounded-xl bg-maroon-50 p-6 sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-maroon-700">
              Our story
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy-800">
              Rooted in Sindh. Built for the World.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Our name comes from Ajrak, a symbol of Sindh&apos;s craftsmanship
              and pride. Like it, we connect tradition with the modern world,
              and open global trade to a new generation.
            </p>
            <Button href="/about" variant="outline" className="mt-5">
              Read Our Story <Arrow className="h-4 w-4" />
            </Button>
          </Reveal>
        </div>
      </section>

    </>
  );
}
