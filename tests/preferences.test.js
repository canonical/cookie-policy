import test from "node:test";
import assert from "node:assert/strict";
import {
  getConsent,
  parsePreferences,
  serializePreferences,
} from "../src/js/preferences.js";

const OPTIONAL = ["functionality", "performance", "advertising"];
const granted = (value) =>
  Object.entries(getConsent(value))
    .filter(([, state]) => state === "granted")
    .map(([key]) => key)
    .sort();

test("every combination round-trips, with advertising adding what it requires", () => {
  for (let mask = 0; mask < 8; mask++) {
    const ids = OPTIONAL.filter((_, i) => mask & (1 << i));
    const expected = ids.includes("advertising") ? OPTIONAL : ids;
    assert.deepEqual(parsePreferences(serializePreferences(ids)), expected);
  }
});

test("serializes to the agreed values", () => {
  assert.equal(serializePreferences([]), "essential");
  assert.equal(serializePreferences(["functionality"]), "functionality");
  assert.equal(serializePreferences(["performance"]), "performance");
  assert.equal(
    serializePreferences(["performance", "functionality"]),
    "functionality.performance"
  );
  // Advertising requires Functionality and Performance
  assert.equal(serializePreferences(["advertising"]), "all");
  assert.equal(serializePreferences(["advertising", "performance"]), "all");
  assert.equal(serializePreferences([...OPTIONAL].reverse()), "all");
});

test("invalid values grant no optional category", () => {
  for (const value of ["", "unset", "true", "bogus", "all.bogus", true, 1.5, null, undefined]) {
    assert.deepEqual(parsePreferences(value), []);
  }
  assert.deepEqual(
    parsePreferences("performance.bogus.performance"),
    ["performance"]
  );
});

test("maps categories to Google consent", () => {
  assert.equal(Object.keys(getConsent("essential")).length, 7);
  assert.deepEqual(granted("essential"), ["security_storage"]);
  assert.deepEqual(granted("performance"), ["analytics_storage", "security_storage"]);
  // A value with Advertising also grants the categories it requires
  assert.equal(granted("advertising").length, 7);
  assert.equal(granted("performance.advertising").length, 7);
  assert.deepEqual(
    granted("functionality"),
    ["functionality_storage", "personalization_storage", "security_storage"]
  );
  assert.deepEqual(
    granted("functionality.performance"),
    [
      "analytics_storage",
      "functionality_storage",
      "personalization_storage",
      "security_storage",
    ]
  );
  assert.equal(granted("all").length, 7);
  assert.deepEqual(granted("essential"), ["security_storage"]); // defaults not mutated
});
