import Hero from "@/components/Hero";
import PriceTable from "@/components/PriceTable";
import QualityTiers from "@/components/QualityTiers";
import TrustSection from "@/components/TrustSection";
import ContactForm from "@/components/ContactForm";
import { iphoneSeries } from "@/data/iphoneModels";

export default function Home() {
  // The form is shown only when the host can send its mail. Without the two
  // settings every send would end in an error, so the visitor gets the phone
  // number and the mail address instead. Read at build time: after setting
  // them, deploy again.
  const formEnabled = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL
  );

  return (
    <main id="top" className="flex flex-1 flex-col">
      <Hero />
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        {iphoneSeries.map((series) => (
          <section key={series.id} id={series.id} className="scroll-mt-24 pb-16">
            <div className="mb-4 text-right">
              <a href="#top" className="text-sm text-gray-400 hover:text-[var(--brand)]">
                Upp ↑
              </a>
            </div>
            <h2 className="mb-6 text-2xl font-bold text-gray-900">{series.label}</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {series.models.map((model) => (
                <PriceTable key={model.id} model={model} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <QualityTiers />
      <TrustSection />
      <ContactForm formEnabled={formEnabled} />
    </main>
  );
}
