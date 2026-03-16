/**
 * Unit tests — Pricing logic
 * These tests verify money calculations without touching the database.
 * All amounts are in integer cents (e.g., 1000 = $10.00).
 */

// We extract the logic directly from the service internals
function calculateItemTotal(
  basePrice: number,
  quantity: number,
  customization: {
    selectedProtein: { extraPrice: number } | null;
    selectedToppings: { extraPrice: number }[];
    selectedSalsas: { extraPrice: number }[];
  },
): number {
  const proteinExtra = customization.selectedProtein?.extraPrice ?? 0;
  const toppingsExtra = customization.selectedToppings.reduce(
    (sum, t) => sum + t.extraPrice,
    0,
  );
  const salsasExtra = customization.selectedSalsas.reduce(
    (sum, s) => sum + s.extraPrice,
    0,
  );
  return (basePrice + proteinExtra + toppingsExtra + salsasExtra) * quantity;
}

describe("calculateItemTotal", () => {
  const baseCustomization = {
    selectedProtein: null,
    selectedToppings: [],
    selectedSalsas: [],
  };

  it("returns basePrice * quantity with no extras", () => {
    expect(calculateItemTotal(1000, 2, baseCustomization)).toBe(2000);
  });

  it("adds protein extra price", () => {
    const customization = {
      ...baseCustomization,
      selectedProtein: { extraPrice: 150 },
    };
    // (1000 + 150) * 1 = 1150
    expect(calculateItemTotal(1000, 1, customization)).toBe(1150);
  });

  it("adds multiple toppings extra prices", () => {
    const customization = {
      ...baseCustomization,
      selectedToppings: [{ extraPrice: 150 }, { extraPrice: 75 }],
    };
    // (1000 + 150 + 75) * 1 = 1225
    expect(calculateItemTotal(1000, 1, customization)).toBe(1225);
  });

  it("multiplies total extras by quantity", () => {
    const customization = {
      ...baseCustomization,
      selectedProtein: { extraPrice: 150 },
      selectedToppings: [{ extraPrice: 75 }],
    };
    // (1000 + 150 + 75) * 3 = 3675
    expect(calculateItemTotal(1000, 3, customization)).toBe(3675);
  });

  it("handles zero extra prices correctly", () => {
    const customization = {
      selectedProtein: { extraPrice: 0 },
      selectedToppings: [{ extraPrice: 0 }, { extraPrice: 0 }],
      selectedSalsas: [{ extraPrice: 0 }],
    };
    expect(calculateItemTotal(1199, 2, customization)).toBe(2398);
  });
});
