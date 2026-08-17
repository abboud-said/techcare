export interface ScreenPrice {
  tier: string;
  price: number;
}

export interface RepairPrice {
  label: string;
  price: number;
}

export interface PhoneModel {
  id: string;
  name: string;
  screenPrices: ScreenPrice[];
  otherRepairs: RepairPrice[];
}

export interface PhoneSeries {
  id: string;
  label: string;
  models: PhoneModel[];
}

// We offer two screen qualities: "Kvalitet A" and "Soft OLED", plus Apple Original.
const screenTierLabels = ["Kvalitet A", "Soft OLED", "Original"];
const repairLabels = [
  "Batteribyte",
  "Laddportbyte",
  "Kamera-fram",
  "Kamera-bak",
  "Högtalare-Musik",
  "Högtalare-Samtal",
  "Baksida (Komplett)",
  "Baksida(endast glaset)",
];

/**
 * screens: [Kvalitet A, Soft OLED, Original]
 * repairs: [Batteribyte, Laddportbyte, Kamera-fram, Kamera-bak,
 *           Högtalare-Musik, Högtalare-Samtal, Baksida (Komplett), Baksida(endast glaset)]
 *
 * `null` means we don't offer that repair for this model — the row is skipped.
 */
function makeModel(
  name: string,
  screens: (number | null)[],
  repairs: (number | null)[]
): PhoneModel {
  return {
    id: name.toLowerCase().replace(/\s+/g, "-"),
    name,
    screenPrices: screenTierLabels
      .map((tier, i) => ({ tier, price: screens[i] }))
      .filter((entry): entry is ScreenPrice => entry.price !== null),
    otherRepairs: repairLabels
      .map((label, i) => ({ label, price: repairs[i] }))
      .filter((entry): entry is RepairPrice => entry.price !== null),
  };
}

export const iphoneSeries: PhoneSeries[] = [
  {
    id: "iphone-17-serien",
    label: "iPhone 17-serien",
    models: [
      makeModel("iPhone 17", [null, 2299, 4799], [1199, 1199, 999, 1799, 999, 899, 2499, 1499]),
      makeModel("iPhone 17 Air", [null, null, 4999], [1299, 1399, 1199, 1799, 1199, 999, 2999, null]),
      makeModel("iPhone 17 Pro", [null, 2899, 4999], [1199, 1499, 1199, 1999, 1099, 999, 2599, 1699]),
      makeModel("iPhone 17 Pro Max", [null, 2999, 4999], [1199, 1399, 1299, 2199, 1199, 999, 2699, 1699]),
    ],
  },
  {
    id: "iphone-16-serien",
    label: "iPhone 16-serien",
    models: [
      makeModel("iPhone 16", [1499, 1799, 2999], [1199, 1199, 999, 1599, 999, 899, 2599, 1499]),
      makeModel("iPhone 16 Plus", [1499, 1899, 2999], [1299, 1399, 1299, 1699, 1199, 999, 2599, 1499]),
      makeModel("iPhone 16 Pro", [1499, 1999, 3999], [1199, 1499, 1199, 1799, 1099, 999, 2699, 1499]),
      makeModel("iPhone 16 Pro Max", [1599, 1999, 4799], [1199, 1399, 1299, 1699, 1199, 999, 2699, 1499]),
    ],
  },
  {
    id: "iphone-15-serien",
    label: "iPhone 15-serien",
    models: [
      makeModel("iPhone 15", [1299, 1699, 3499], [899, 999, 999, 1599, 899, 699, 2299, 1199]),
      makeModel("iPhone 15 Plus", [1299, 1699, 3499], [999, 1199, 999, 1699, 799, 699, 2299, 1199]),
      makeModel("iPhone 15 Pro", [1399, 1699, 3699], [999, 1199, 999, 1799, 999, 799, 3299, 1199]),
      makeModel("iPhone 15 Pro Max", [1399, 1899, 3899], [999, 1099, 799, 1499, 799, 699, 2299, 1199]),
    ],
  },
  {
    id: "iphone-14-serien",
    label: "iPhone 14-serien",
    models: [
      makeModel("iPhone 14", [1099, 1499, 1999], [799, 799, 699, 1199, 699, 599, 2399, 999]),
      makeModel("iPhone 14 Plus", [1199, 1599, 2699], [799, 799, 699, 1599, 699, 599, 1999, 999]),
      makeModel("iPhone 14 Pro", [1199, 1499, 2599], [799, 799, 699, 1499, 699, 599, 2599, 1199]),
      makeModel("iPhone 14 Pro Max", [1199, 1699, 3899], [799, 999, 799, 1499, 699, 599, 2899, 1199]),
    ],
  },
  {
    id: "iphone-13-serien",
    label: "iPhone 13-serien",
    models: [
      makeModel("iPhone 13 Mini", [999, null, 2299], [699, 799, 699, 999, 699, 599, 2399, 999]),
      makeModel("iPhone 13", [999, 1499, 1899], [799, 799, 599, 999, 699, 599, 2199, 999]),
      makeModel("iPhone 13 Pro", [1199, 1499, 2499], [799, 799, 699, 1499, 699, 599, 2199, 999]),
      makeModel("iPhone 13 Pro Max", [1199, 1499, 2899], [999, 799, 799, 1499, 699, 599, 2599, 1199]),
    ],
  },
  {
    id: "iphone-12-serien",
    label: "iPhone 12-serien",
    models: [
      makeModel("iPhone 12 Mini", [999, 1599, 1999], [599, 699, 599, 999, 699, 599, 1599, 799]),
      makeModel("iPhone 12", [999, 1399, 1799], [699, 699, 799, 999, 699, 599, 1999, 999]),
      makeModel("iPhone 12 Pro", [999, 1399, 1799], [699, 699, 799, 999, 699, 599, 1999, 999]),
      makeModel("iPhone 12 Pro Max", [1199, 1499, 2299], [899, 699, 699, 1499, 699, 599, 2399, 999]),
    ],
  },
  {
    id: "iphone-11-serien",
    label: "iPhone 11-serien",
    models: [
      makeModel("iPhone 11", [899, null, 1499], [599, 699, 799, 999, 699, 599, 1899, 799]),
      makeModel("iPhone 11 Pro", [999, 1399, 1899], [599, 799, 799, 1199, 699, 599, 2299, 999]),
      makeModel("iPhone 11 Pro Max", [999, 1499, 1999], [599, 799, 699, 1199, 699, 599, 2299, 999]),
    ],
  },
  {
    id: "iphone-xs-serien",
    label: "iPhone XS-serien",
    models: [
      makeModel("iPhone XR", [899, null, 1699], [499, 599, 499, 599, 499, 399, 1699, 799]),
      makeModel("iPhone X", [799, null, 1499], [599, 599, 699, 899, 599, 499, 1799, 999]),
      makeModel("iPhone XS", [899, null, 1599], [699, 599, 699, 999, 699, 499, 1799, 999]),
      makeModel("iPhone XS Max", [999, 1299, 1899], [699, 799, 899, 1199, 799, 599, 2199, 999]),
    ],
  },
];
