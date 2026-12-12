import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/UI";
import { MapPin, Phone, Mail } from "@/components/Icons";
import { contactInfo } from "@/data/contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact Ajrak Impex International for general questions, partnership notes, or office information.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageHero
        title="Contact Us"
        text="Have a general question about our company, offices, or working together? Send us a message."
      />
      <section className="ajrak-pattern py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ContactForm />

          <Reveal direction="right" className="space-y-6">
            <div className="rounded-xl bg-white p-6 shadow-lg ring-1 ring-slate-100 sm:p-8">
              <h2 className="text-xl font-extrabold text-navy-800">{contactInfo.company}</h2>
              <p className="mt-2 text-sm text-slate-500">{contactInfo.registration}</p>
              <h3 className="mt-6 font-bold text-navy-800">Our Offices</h3>
              <ul className="mt-3 space-y-4 text-sm text-slate-700">
                <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-maroon-700" /><span><strong>Head Office:</strong> {contactInfo.headOffice}</span></li>
                <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-maroon-700" /><span><strong>Branch Office:</strong> {contactInfo.branchOffice}</span></li>
                {contactInfo.phones.map((phone) => (
                  <li key={phone} className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-maroon-700" /><a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-maroon-700">{phone}</a></li>
                ))}
                {contactInfo.emails.map((email) => (
                  <li key={email} className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-maroon-700" /><a href={`mailto:${email}`} className="break-all hover:text-maroon-700">{email}</a></li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://wa.me/923005310821" target="_blank" rel="noreferrer" className="rounded-md bg-maroon-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-maroon-800">Chat on WhatsApp</a>
                <a href="https://www.facebook.com/Ajrakimpex" target="_blank" rel="noreferrer" className="rounded-md border border-maroon-700 px-4 py-2 text-sm font-semibold text-maroon-700 transition hover:bg-maroon-50">Facebook</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl shadow-sm ring-1 ring-slate-100">
              <iframe
                title="Ajrak Impex location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5498.441593668943!2d68.75171595474983!3d27.52950170993047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3935db0046529859%3A0xc585d1a43d29d849!2sAjrak%20IMPEX!5e0!3m2!1sen!2s!4v1795894152124!5m2!1sen!2s"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-[350px] w-full sm:h-[450px]"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
