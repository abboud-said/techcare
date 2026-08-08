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

// screens: [Budgetkopia (unused — not offered), Kvalitet A, Soft OLED, Original]
// repairs: [Batteribyte, Laddportbyte, Kamera-fram, Kamera-bak, Högtalare-Musik, Högtalare-Samtal, Baksida (Komplett), Baksida(endast glaset)]
function makeModel(name: string, screens: number[], repairs: number[]): PhoneModel {
  const offeredScreens = screens.slice(1); // drop the Budgetkopia price, we don't offer that tier

  return {
    id: name.toLowerCase().replace(/\s+/g, "-"),
    name,
    screenPrices: screenTierLabels.map((tier, i) => ({ tier, price: offeredScreens[i] })),
    otherRepairs: repairLabels.map((label, i) => ({ label, price: repairs[i] })),
  };
}

export const iphoneSeries: PhoneSeries[] = [
  {
    // Placeholder — only "Original" screen (4799) and Batteribyte (1199) are real numbers.
    id: "iphone-17-serien",
    label: "iPhone 17-serien",
    models: [
      makeModel("iPhone 17", [1799, 2799, 3599, 4799], [1199, 1299, 1099, 1699, 1099, 999, 2699, 1599]),
      makeModel("iPhone 17 Air", [1799, 2799, 3799, 4999], [1199, 1299, 1099, 1699, 1099, 999, 2699, 1599]),
      makeModel("iPhone 17 Pro", [1899, 2899, 4299, 6299], [1199, 1499, 1199, 1799, 1099, 999, 2799, 1599]),
      makeModel("iPhone 17 Pro Max", [1999, 2999, 4499, 6999], [1199, 1399, 1299, 1699, 1199, 999, 2799, 1599]),
    ],
  },
  {
    // Real prices, taken directly from the reference site.
    id: "iphone-16-serien",
    label: "iPhone 16-serien",
    models: [
      makeModel("iPhone 16", [1299, 1499, 1799, 2999], [1199, 1199, 999, 1599, 999, 899, 2599, 1499]),
      makeModel("iPhone 16 Plus", [1299, 1499, 1899, 2999], [1299, 1399, 1299, 1699, 1199, 999, 2599, 1499]),
      makeModel("iPhone 16 Pro", [1299, 1499, 1999, 3999], [1199, 1499, 1199, 1799, 1099, 999, 2699, 1499]),
      makeModel("iPhone 16 Pro Max", [1399, 1599, 1999, 4799], [1199, 1399, 1299, 1699, 1199, 999, 2699, 1499]),
    ],
  },
  {
    id: "iphone-15-serien",
    label: "iPhone 15-serien",
    models: [
      makeModel("iPhone 15", [1099, 1299, 1599, 2999], [1099, 1099, 899, 1499, 899, 799, 2499, 1399]),
      makeModel("iPhone 15 Plus", [1099, 1299, 1699, 2999], [1199, 1299, 1199, 1599, 1099, 899, 2499, 1399]),
      makeModel("iPhone 15 Pro", [1199, 1399, 1799, 3599], [1099, 1399, 1099, 1699, 999, 899, 2599, 1399]),
      makeModel("iPhone 15 Pro Max", [1299, 1499, 1899, 3899], [1099, 1299, 1199, 1599, 1099, 899, 2599, 1399]),
    ],
  },
  {
    id: "iphone-14-serien",
    label: "iPhone 14-serien",
    models: [
      makeModel("iPhone 14", [899, 1099, 1399, 1999], [999, 999, 799, 1299, 799, 699, 2299, 1299]),
      makeModel("iPhone 14 Plus", [899, 1099, 1499, 2399], [1099, 1199, 1099, 1399, 999, 799, 2299, 1299]),
      makeModel("iPhone 14 Pro", [999, 1199, 1599, 2999], [999, 1299, 999, 1499, 899, 799, 2399, 1299]),
      makeModel("iPhone 14 Pro Max", [1099, 1299, 1699, 3899], [999, 1199, 1099, 1399, 999, 799, 2399, 1299]),
    ],
  },
  {
    id: "iphone-13-serien",
    label: "iPhone 13-serien",
    models: [
      makeModel("iPhone 13 Mini", [699, 899, 1199, 1699], [899, 899, 699, 1199, 699, 599, 1999, 1199]),
      makeModel("iPhone 13", [799, 999, 1299, 1999], [899, 899, 699, 1199, 699, 599, 1999, 1199]),
      makeModel("iPhone 13 Pro", [899, 1099, 1399, 2499], [899, 999, 799, 1299, 799, 699, 2099, 1199]),
      makeModel("iPhone 13 Pro Max", [999, 1199, 1499, 2999], [899, 999, 899, 1299, 799, 699, 2099, 1199]),
    ],
  },
  {
    id: "iphone-12-serien",
    label: "iPhone 12-serien",
    models: [
      makeModel("iPhone 12 Mini", [599, 799, 1099, 1799], [799, 799, 599, 999, 599, 499, 1799, 1099]),
      makeModel("iPhone 12", [699, 899, 1199, 1899], [799, 799, 599, 999, 599, 499, 1799, 1099]),
      makeModel("iPhone 12 Pro", [799, 999, 1299, 2099], [799, 899, 699, 1099, 699, 599, 1899, 1099]),
      makeModel("iPhone 12 Pro Max", [899, 1099, 1399, 2299], [799, 899, 799, 1099, 699, 599, 1899, 1099]),
    ],
  },
  {
    id: "iphone-11-serien",
    label: "iPhone 11-serien",
    models: [
      makeModel("iPhone 11", [599, 799, 999, 1699], [699, 699, 599, 899, 599, 499, 1699, 999]),
      makeModel("iPhone 11 Pro", [699, 899, 1099, 1999], [699, 799, 699, 999, 699, 599, 1799, 999]),
      makeModel("iPhone 11 Pro Max", [799, 999, 1199, 2299], [699, 799, 699, 999, 699, 599, 1799, 999]),
    ],
  },
  {
    id: "iphone-xs-serien",
    label: "iPhone XS-serien",
    models: [
      makeModel("iPhone XR", [499, 699, 899, 999], [599, 599, 499, 799, 499, 399, 1499, 899]),
      makeModel("iPhone X", [499, 699, 899, 1199], [599, 599, 499, 799, 499, 399, 1499, 899]),
      makeModel("iPhone XS", [499, 699, 899, 1299], [599, 599, 499, 799, 499, 399, 1499, 899]),
      makeModel("iPhone XS Max", [599, 799, 999, 1499], [599, 699, 599, 899, 599, 499, 1599, 899]),
    ],
  },
];
