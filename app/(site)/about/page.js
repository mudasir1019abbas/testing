import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Button, PageHero, SectionTitle } from "@/components/UI";
import { Arrow } from "@/components/Icons";
import Link from "next/link";
import { aboutValues as values, aboutStripItems } from "@/data/pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us",
  description: "A Karachi-based import-export company opening global trade to a new generation.",
  path: "/about",
});


export default function About() {
  return (
    <>
      <PageHero
        title="About Ajrak Impex International"
        text="A Karachi-based import-export company opening global trade to a new generation."
      />

      <section id="strip" className="bg-maroon-700 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-evenly gap-x-6 gap-y-3 px-4 py-4 text-center text-sm font-semibold sm:px-6 lg:px-8">
          {aboutStripItems.map((item) => (
            <span key={item} className="inline-flex items-center gap-3">
              <span>{item}</span>
            </span>
          ))}
        </div>
      </section>

      <section id="company-overview" className="scroll-mt-24 bg-white py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <Reveal className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-maroon-700">
              Company overview
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy-800 sm:text-3xl">
              Making global trade more accessible
            </h2>
            <p className="text-lg leading-8 text-slate-700">
              We believe great products shouldn&apos;t be a privilege. At Ajrak Impex, we bring the world&apos;s freshest trends-fashion,
              accessories, gadgets, sports gear, snacks and more to Pakistan at prices that make sense.
            </p>
            <p className="mt-5 leading-7 text-slate-600">
              We started with a simple idea: young, driven people deserve a real way into global trade, even with zero experience.
              So we built a company that does the heavy lifting with you, not just for you.
            </p>
          </Reveal>
          <Reveal direction="right" className="min-w-0">
            <Image
              src="/images/shipping-containers.jpg"
              alt="Illustration of shipping containers representing Ajrak Impex's import and export work"
              width={640}
              height={480}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="h-auto w-full rounded-xl ring-1 ring-slate-200"
            />
          </Reveal>
        </div>
      </section>

      <section id="partner-network" className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <Reveal className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-maroon-700">
              How we work
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-navy-800 sm:text-3xl">
              Professional Partner Network
            </h2>
            <span className="mt-3 block h-1 w-14 rounded bg-maroon-700" />
            <p className="mt-4 leading-7 text-slate-600">
              Ajrak Impex International facilitates business services through a professional network of relevant service providers. We clarify customer requirements and coordinate the appropriate next step.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Specific partners and qualifications are assessed for each requirement. The platform does not represent partnerships or credentials that have not been separately confirmed.
            </p>
          </Reveal>
          <Reveal direction="right" className="min-w-0">
            <Image
              src="/images/partner-network.jpg"
              alt="Illustration of a business coordinating with a network of independent service providers"
              width={640}
              height={480}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="h-auto w-full rounded-xl ring-1 ring-slate-200"
            />
          </Reveal>
        </div>
      </section>

    

      <section id="mission-vision" className="scroll-mt-24 bg-white py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.9fr] lg:px-8">
          <Reveal className="min-w-0">
            <h2 className="text-2xl font-extrabold text-navy-800">Our Mission</h2>
            <p className="mt-3 leading-7 text-slate-600">
              To open the doors of global trade to young professionals by making sourcing, importing, and investing simple,
              affordable, and transparent, so that anyone with drive can begin, whatever their experience.
            </p>
          </Reveal>
          <Reveal className="min-w-0">
            <h2 className="text-2xl font-extrabold text-navy-800">Our Vision</h2>
            <p className="mt-3 leading-7 text-slate-600">
              To become Pakistan&apos;s most trusted launchpad for young traders and investors, connecting local ambition with global opportunity.
            </p>
          </Reveal>
          <Reveal direction="right" className="min-w-0">
            <Image
              src="/images/illustrations/mission-vision.svg"
              alt="Illustration of a compass and forward route representing the company's mission and vision"
              width={640}
              height={480}
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
              className="h-auto w-full rounded-xl ring-1 ring-slate-200"
            />
          </Reveal>
        </div>
      </section>

      <section className="ajrak-pattern py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title="What We Stand For" subtitle="Affordable. Trendy. Quality you can trust. Styles you won't find in local markets, made accessible to everyone." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 80}>
                <div className="h-full rounded-xl bg-white p-5 text-center shadow-sm ring-1 ring-slate-100">
                  <Icon className="mx-auto h-9 w-9 text-maroon-700" />
                  <h3 className="mt-3 font-bold text-navy-800">{title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="mb-4 text-slate-600">Whether you&apos;re a first-time entrepreneur or simply curious about your next opportunity, your journey can begin here.</p>
            <Button href="/contact">Talk to Our Team <Arrow className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>
    </>
  );
}
