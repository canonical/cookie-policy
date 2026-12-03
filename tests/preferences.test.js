import test from "node:test";
import assert from "node:assert/strict";
import {
  getConsent,
  parsePreferences,
  serializePreferences,
} from "../src/js/preferences.js";

const OPTIONAL = ["functionality", "performance", "advertising"];
const ADS = ["ad_storage", "ad_user_data", "ad_personalization"];
const granted = (value) =>
  Object.entries(getConsent(value))
    .filter(([, state]) => state === "granted")
    .map(([key]) => key)
    .sort();

test("every combination round-trips", () => {
  for (let mask = 0; mask < 8; mask++) {
    const ids = OPTIONAL.filter((_, i) => mask & (1 << i));
    assert.deepEqual(parsePreferences(serializePreferences(ids)), ids);
  }
});

test("serializes to the agreed values", () => {
  assert.equal(serializePreferences([]), "essential");
  assert.equal(serializePreferences(["advertising"]), "advertising");
  assert.equal(
    serializePreferences(["advertising", "performance"]),
    "performance.advertising"
  );
  assert.equal(serializePreferences([...OPTIONAL].reverse()), "all");
});

test("invalid values grant no optional category", () => {
  for (const value of ["", "unset", "true", "bogus", "all.bogus", true, 1.5, null, undefined]) {
    assert.deepEqual(parsePreferences(value), []);
  }
  assert.deepEqual(
    parsePreferences("advertising.bogus.performance.advertising"),
    ["performance", "advertising"]
  );
});

test("maps categories to Google consent", () => {
  assert.equal(Object.keys(getConsent("essential")).length, 7);
  assert.deepEqual(granted("essential"), ["security_storage"]);
  assert.deepEqual(granted("performance"), ["analytics_storage", "security_storage"]);
  assert.deepEqual(granted("advertising"), [...ADS, "security_storage"].sort());
  assert.deepEqual(
    granted("functionality"),
    ["functionality_storage", "personalization_storage", "security_storage"]
  );
  assert.deepEqual(
    granted("performance.advertising"),
    [...ADS, "analytics_storage", "security_storage"].sort()
  );
  assert.equal(granted("all").length, 7);
  assert.deepEqual(granted("essential"), ["security_storage"]); // defaults not mutated
});
