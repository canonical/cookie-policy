import test from "node:test";
import assert from "node:assert/strict";
import { Control } from "../src/js/control.js";
import { controlsContent } from "../src/js/content.js";
import { Manager } from "../src/js/manager.js";
import { Notification } from "../src/js/notification.js";

// Like a real button, ignores clicks while disabled
const createButton = () => {
  const listeners = [];
  return {
    disabled: false,
    addEventListener: (_, listener) => listeners.push(listener),
    click() {
      if (!this.disabled) listeners.forEach((listener) => listener());
    },
  };
};

const createContainer = (selectors) => {
  const buttons = Object.fromEntries(
    selectors.map((selector) => [selector, createButton()])
  );
  const container = {
    buttons,
    querySelector: (selector) =>
      selector === ".cookie-manager-buttons" ? container : buttons[selector],
    querySelectorAll: () => Object.values(buttons),
  };
  return container;
};

// Holds each save request open until finishSaves() is called
const setupPage = () => {
  const page = { accepted: [], consent: [], requests: [] };
  globalThis.document = {
    get cookie() {
      return `_cookies_accepted=${page.accepted.at(-1) ?? ""}`;
    },
    set cookie(value) {
      const match = value.match(/^_cookies_accepted=([^;]*)/);
      if (match) page.accepted.push(match[1]);
    },
    querySelectorAll: () => [],
  };
  globalThis.dataLayer = [];
  globalThis.window = {
    gtag: (_command, _action, consent) => page.consent.push(consent),
  };
  globalThis.fetch = () =>
    new Promise((resolve) => {
      page.requests.push(() =>
        resolve({ ok: true, json: async () => ({ cookies_freshness_ts: 1 }) })
      );
    });
  page.finishSaves = async () => {
    [...page.requests].reverse().forEach((finish) => finish());
    await new Promise((resolve) => setTimeout(resolve, 0));
  };
  return page;
};

test("each consent switch is named after its category", () => {
  for (const language of ["default", "zh", "ja"]) {
    for (const details of controlsContent.filter((c) => c.enableSwitcher)) {
      let markup = "";
      globalThis.document = {
        cookie: "",
        createElement: () => ({
          set innerHTML(value) {
            markup = value;
          },
          querySelector: () => null,
        }),
      };
      new Control(details, { appendChild: () => {} }, language);

      const input = markup.match(/<input[^>]*>/)[0];
      const { title } = details.content[language];
      assert.ok(input.includes(`aria-label="${title}"`), input);
    }
  }
});

for (const [first, second, expected, adStorage] of [
  [".js-close-all", ".js-accept-essential", "all", "granted"],
  [".js-accept-essential", ".js-close-all", "essential", "denied"],
]) {
  test(`banner ignores other choices while saving ${expected}`, async () => {
    const page = setupPage();
    const container = createContainer([
      ".js-close-all",
      ".js-accept-essential",
      ".js-manage",
    ]);
    let closed = 0;
    let managed = 0;
    const notification = new Notification(
      container,
      () => managed++,
      () => closed++
    );
    notification.initaliseListeners();

    container.buttons[first].click();
    container.buttons[second].click();
    container.buttons[first].click();
    container.buttons[".js-manage"].click();
    await page.finishSaves();

    assert.deepEqual(page.accepted, [expected]);
    assert.deepEqual(page.consent.map((c) => c.ad_storage), [adStorage]);
    assert.equal(closed, 1);
    assert.equal(managed, 0);
  });
}

test("modal ignores other choices while saving all", async () => {
  const page = setupPage();
  const container = createContainer([".js-close", ".js-save-preferences"]);
  let closed = 0;
  const manager = new Manager(container, () => closed++);
  manager.initaliseListeners();

  container.buttons[".js-close"].click();
  container.buttons[".js-save-preferences"].click();
  container.buttons[".js-close"].click();
  await page.finishSaves();

  assert.deepEqual(page.accepted, ["all"]);
  assert.deepEqual(page.consent.map((c) => c.ad_storage), ["granted"]);
  assert.equal(closed, 1);
});

// A modal with one switch already on and two still off
const setupModalWithSwitches = (reduceMotion) => {
  const page = setupPage();
  window.matchMedia = () => ({ matches: reduceMotion });
  const container = createContainer([".js-close", ".js-save-preferences"]);
  let closed = 0;
  const manager = new Manager(container, () => closed++);
  const switches = [true, false, false].map((checked) => ({ checked }));
  manager.controlsStore = switches.map((element) =>
    Object.assign(Object.create(Control.prototype), { element })
  );
  manager.initaliseListeners();
  return { page, container, switches, closed: () => closed };
};

test("modal turns all switches on before closing after accept all", async () => {
  const { page, container, switches, closed } = setupModalWithSwitches(false);

  container.buttons[".js-close"].click();
  assert.deepEqual(switches.map((s) => s.checked), [true, true, true]);
  await page.finishSaves();
  assert.deepEqual(page.accepted, ["all"]);
  assert.equal(closed(), 0);

  await new Promise((resolve) => setTimeout(resolve, 550));
  assert.equal(closed(), 1);
});

test("modal closes straight after saving when motion is reduced", async () => {
  const { page, container, switches, closed } = setupModalWithSwitches(true);

  container.buttons[".js-close"].click();
  assert.deepEqual(switches.map((s) => s.checked), [true, true, true]);
  await page.finishSaves();
  assert.equal(closed(), 1);
});

// A modal whose switches are all off, with the given category IDs
const setupLinkedSwitches = () => {
  setupPage();
  const container = createContainer([".js-close", ".js-save-preferences"]);
  container.buttons[".js-close"].style = {};
  const manager = new Manager(container, () => {});
  manager.controlsStore = ["functionality", "performance", "advertising"].map(
    (id) =>
      Object.assign(Object.create(Control.prototype), {
        id,
        element: { checked: false },
      })
  );
  const flip = (id, checked) => {
    manager.controlsStore.find((c) => c.getId() === id).element.checked = checked;
    manager.onSwitchChange(id);
  };
  const states = () => manager.controlsStore.map((c) => c.isChecked());
  return { flip, states };
};

test("turning a level on turns on the levels below it", () => {
  for (const [id, expected] of [
    ["functionality", [true, false, false]],
    ["performance", [true, true, false]],
    ["advertising", [true, true, true]],
  ]) {
    const { flip, states } = setupLinkedSwitches();
    flip(id, true);
    assert.deepEqual(states(), expected, id);
  }
});

test("turning a level off turns off the levels above it", () => {
  for (const [id, expected] of [
    ["advertising", [true, true, false]],
    ["performance", [true, false, false]],
    ["functionality", [false, false, false]],
  ]) {
    const { flip, states } = setupLinkedSwitches();
    flip("advertising", true);
    flip(id, false);
    assert.deepEqual(states(), expected, id);
  }
});

test("turning a level back on leaves the levels above it off", () => {
  const { flip, states } = setupLinkedSwitches();
  flip("advertising", true);
  flip("functionality", false);
  flip("performance", true);
  assert.deepEqual(states(), [true, true, false]);
});
