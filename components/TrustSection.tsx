const values = [
  {
    title: "Transparenta priser",
    description: "Inga dolda avgifter. Du ser priset innan vi börjar.",
  },
  {
    title: "Erfarna tekniker",
    description: "Certifierade specialister med lång erfarenhet av mobilreparationer.",
  },
  {
    title: "Snabb service",
    description: "De flesta reparationer är klara samma dag.",
  },
  {
    title: "Kvalitetsdelar",
    description: "Vi använder komponenter av hög kvalitet i alla reparationer.",
  },
];

export default function TrustSection() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-2xl font-bold text-gray-900">Service du kan lita på!</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600">
          Professionell iPhone-reparation till rättvist pris — oavsett modell.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="rounded-lg border border-gray-200 p-6">
              <h3 className="font-bold text-[var(--brand-dark)]">{value.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
