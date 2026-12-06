import { test } from "node:test";
import assert from "node:assert/strict";
import { qarRatesFrom } from "../lib/fx-rates";

test("live rates: the feed's per-QAR rates become QAR per 1 unit of each of our currencies", () => {
  const feed = { result: "success", time_last_update_unix: 1796515351, rates: { QAR: 1, USD: 0.274725, EUR: 0.2538, ZZZ: 5 } };
  const r = qarRatesFrom(feed);
  assert.ok(r);
  assert.equal(r.rates.USD, 3.640004);
  assert.equal(r.rates.EUR, 3.940110);
  assert.equal(r.rates.QAR, undefined);
  assert.equal("ZZZ" in r.rates, false);
  assert.equal(r.updated_at, new Date(1796515351 * 1000).toISOString());
});

test("live rates: a failed or malformed feed gives nothing", () => {
  assert.equal(qarRatesFrom({ result: "error" }), null);
  assert.equal(qarRatesFrom(null), null);
  assert.equal(qarRatesFrom({ result: "success", rates: { USD: 0 } }), null);
});
