export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:justify-between">
        <div>
          <span className="text-lg font-bold text-gray-900">TechCare</span>
          <p className="mt-2 max-w-xs text-sm text-gray-600">
            Service du kan lita på — reparationer av mobiler och datorer med
            snabb leverans och tydliga priser.
          </p>
        </div>

        <div className="flex flex-col gap-1 text-sm text-gray-600">
          <a href="tel:010-1234567" className="font-medium text-gray-900 hover:text-[var(--brand)]">
            010-123 45 67
          </a>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--brand)]"
          >
            TechCare AB, Exempelgatan 1, 111 22 Stockholm
          </a>
          <a href="mailto:info@techcare.se" className="hover:text-[var(--brand)]">
            info@techcare.se
          </a>
        </div>
      </div>

      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        Copyright © TechCare AB. Alla rättigheter förbehållna.
      </div>
    </footer>
  );
}
