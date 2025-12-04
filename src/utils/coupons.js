export const SEED_COUPONS_KEY = "ecom_coupons_v1";

export const seedCoupons = () => {
  const existing = JSON.parse(localStorage.getItem(SEED_COUPONS_KEY) || "null");
  if (!existing) {
    const coupons = [
      {
        code: "WELCOME10",
        type: "percent",
        value: 10,
        expires: Date.now() + 1000 * 60 * 60 * 24 * 30,
        minCart: 0,
        categories: [],
        products: [],
      },
      {
        code: "FLAT50",
        type: "flat",
        value: 50,
        expires: Date.now() + 1000 * 60 * 60 * 24 * 10,
        minCart: 300,
        categories: [],
        products: [],
      },
      {
        code: "CLOTH20",
        type: "percent",
        value: 20,
        expires: Date.now() + 1000 * 60 * 60 * 24 * 15,
        minCart: 0,
        categories: ["Clothing"],
        products: [],
      },
    ];
    localStorage.setItem(SEED_COUPONS_KEY, JSON.stringify(coupons));
    return coupons;
  }
  return existing;
};

export const findCoupon = (code) => {
  const coupons = seedCoupons();
  return coupons.find((c) => c.code === (code || "").toUpperCase());
};
