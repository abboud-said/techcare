import { company } from "@/data/company";
import { iphoneSeries } from "@/data/iphoneModels";

export default function Hero() {
  return (
    <section className="bg-gray-50 px-4 py-16 text-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mb-4"
        >
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <line x1="10" y1="19" x2="14" y2="19" />
        </svg>

        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          iPhone reparation i Stockholm
        </h1>
        <p className="mt-3 text-gray-600">
          Skärmbyte, batteribyte och laddport till fasta priser — oftast klart
          samma dag. Se hela prislistan nedan.
        </p>
        <p className="mt-1 text-gray-600">
          Om du behöver hjälp är du välkommen att kontakta oss på{" "}
          <a href={company.phoneHref} className="font-semibold text-[var(--brand)]">
            {company.phoneDisplay}
          </a>
          .
        </p>

        <nav className="mt-8 flex flex-wrap justify-center gap-2">
          {iphoneSeries.map((series) => (
            <a
              key={series.id}
              href={`#${series.id}`}
              className="rounded-full border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              {series.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
