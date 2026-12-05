import { test } from "node:test";
import assert from "node:assert/strict";
import { lineCbm } from "../lib/freight";

test("mm dimensions convert like the other units", () => {
  assert.equal(lineCbm({ length: 1000, width: 1000, height: 1000, qty: 2 }, "mm"), lineCbm({ length: 1, width: 1, height: 1, qty: 2 }, "m"));
  assert.ok(Math.abs(lineCbm({ length: 1200, width: 800, height: 1500, qty: 1 }, "mm") - 1.44) < 1e-9);
});

test("no dimensions: typed CBM gives volumetric weight, a typed volumetric weight overrides it", async () => {
  const { cargoTotals, packageCount } = await import("../lib/freight");
  const air = cargoTotals([], "m", "air", 100, { pieces: 3, cbm: 1.2 });
  assert.equal(air.pieces, 3);
  assert.equal(air.cbm, 1.2);
  assert.equal(air.volumetricWeight, 200); // 1.2 m³ × 1,000,000 / 6000
  assert.equal(air.basis, "volumetric");
  const typed = cargoTotals([], "m", "air", 100, { cbm: 1.2, volumetricWeight: 50 });
  assert.equal(typed.volumetricWeight, 50);
  assert.equal(typed.chargeableWeight, 100);
  // Dimensions ignore the typed totals.
  assert.equal(cargoTotals([{ length: 1, width: 1, height: 1, qty: 2 }], "m", "sea", null, { cbm: 9, pieces: 7 }).cbm, 2);
  assert.equal(packageCount(3, "pallet"), "3 Pallets");
  assert.equal(packageCount(1, "box"), "1 Box");
  assert.equal(packageCount(0, "box"), null);
});
