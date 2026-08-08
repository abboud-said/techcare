import { PhoneModel } from "@/data/iphoneModels";
import PhoneIcon from "@/components/PhoneIcon";

function formatPrice(price: number) {
  return `${price.toLocaleString("sv-SE")}:-`;
}

export default function PriceTable({ model }: { model: PhoneModel }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-gray-200 p-6 text-center">
      <PhoneIcon />
      <h3 className="mt-4 text-lg font-bold text-[var(--brand-dark)]">{model.name}</h3>

      <div className="mt-3 flex flex-col gap-1.5 text-sm text-gray-600">
        {model.screenPrices.map((screen) => (
          <p key={screen.tier}>
            Skärmbyte <span className="font-semibold text-gray-900">{screen.tier}</span>{" "}
            <span className="font-bold text-[var(--brand-dark)]">{formatPrice(screen.price)}</span>
          </p>
        ))}
        {model.otherRepairs.map((repair) => (
          <p key={repair.label}>
            {repair.label}{" "}
            <span className="font-bold text-[var(--brand-dark)]">{formatPrice(repair.price)}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
