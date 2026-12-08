import test from "node:test";
import assert from "node:assert/strict";
import { setCookie } from "../src/js/utils.js";

test("only Performance consent sends a pageview", () => {
  for (const [value, count] of [
    ["all", 1],
    ["performance", 1],
    ["performance.advertising", 1],
    // Advertising requires Performance
    ["advertising", 1],
    ["essential", 0],
    [true, 0],
    [1700000000.5, 0],
    [undefined, 0],
  ]) {
    globalThis.document = { cookie: "" };
    globalThis.dataLayer = [];
    setCookie("_cookies_accepted=", value);
    assert.equal(dataLayer.length, count, String(value));
  }
});
