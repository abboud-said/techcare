const tiers = [
  {
    name: "Kvalitet A",
    description:
      "Utmärkt färgåtergivning och hög ljusstyrka som matchar originalstandard. Byggd för lång hållbarhet till ett bra pris.",
  },
  {
    name: "Soft OLED",
    description:
      "Exceptionell färgåtergivning med djupa svarta toner och breda betraktningsvinklar. Passar dig som är extra noga med skärmkvaliteten.",
  },
  {
    name: "Apple Original",
    description:
      "100% originalskärm från Apple. Perfekt färgnoggrannhet, mjuk touchupplevelse och full kompatibilitet med framtida iOS-uppdateringar.",
  },
];

export default function QualityTiers() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-bold text-gray-900">
          Vilken skärmkvalitet ska du välja?
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {tiers.map((tier) => (
            <div key={tier.name} className="rounded-lg border border-gray-200 bg-white p-6">
              <h3 className="font-bold text-[var(--brand-dark)]">{tier.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{tier.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
