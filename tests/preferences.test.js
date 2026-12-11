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

test("saves the highest level chosen, which includes the levels below", () => {
  assert.equal(serializePreferences([]), "essential");
  assert.equal(serializePreferences(["essential"]), "essential");
  assert.equal(serializePreferences(["functionality"]), "functionality");
  assert.equal(serializePreferences(["performance"]), "performance");
  assert.equal(serializePreferences(["functionality", "performance"]), "performance");
  assert.equal(serializePreferences(["advertising"]), "all");
  assert.equal(serializePreferences([...OPTIONAL].reverse()), "all");
});

test("each value reads back as its level and every level below", () => {
  assert.deepEqual(parsePreferences("essential"), []);
  assert.deepEqual(parsePreferences("functionality"), ["functionality"]);
  assert.deepEqual(parsePreferences("performance"), ["functionality", "performance"]);
  assert.deepEqual(parsePreferences("all"), OPTIONAL);
  for (let level = 0; level < OPTIONAL.length; level++) {
    const ids = OPTIONAL.slice(0, level + 1);
    assert.deepEqual(parsePreferences(serializePreferences(ids)), ids);
  }
});

test("invalid values grant no optional category", () => {
  for (const value of ["", "unset", "true", "bogus", "all.bogus", "functionality.performance", true, 1.5, null, undefined]) {
    assert.deepEqual(parsePreferences(value), []);
  }
});

test("maps categories to Google consent", () => {
  assert.equal(Object.keys(getConsent("essential")).length, 7);
  assert.deepEqual(granted("essential"), ["security_storage"]);
  assert.deepEqual(
    granted("functionality"),
    ["functionality_storage", "personalization_storage", "security_storage"]
  );
  // Performance includes Functionality
  assert.deepEqual(
    granted("performance"),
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
