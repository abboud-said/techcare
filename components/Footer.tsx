import Image from "next/image";
import { company } from "@/data/company";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <Image
            src="/logo.png"
            alt={`${company.name} — dator & mobil service`}
            width={1200}
            height={301}
            className="h-10 w-auto"
          />
          <p className="mt-3 max-w-xs text-sm text-gray-600">
            Service du kan lita på — reparationer av mobiler och datorer med
            snabb leverans och tydliga priser.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-900">Kontakt</h3>
          <div className="mt-2 flex flex-col gap-1 text-sm text-gray-600">
            <a href={company.phoneHref} className="hover:text-[var(--brand)]">
              {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`} className="hover:text-[var(--brand)]">
              {company.email}
            </a>
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--brand)]"
            >
              {company.street}
              <br />
              {company.postalCode} {company.city}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-900">Öppettider</h3>
          <dl className="mt-2 flex flex-col gap-1 text-sm text-gray-600">
            {company.openingHours.map((entry) => (
              <div key={entry.days} className="flex justify-between gap-4 sm:max-w-[14rem]">
                <dt>{entry.days}</dt>
                <dd>{entry.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        Copyright © {company.legalName}. Alla rättigheter förbehållna.
      </div>
    </footer>
  );
}
