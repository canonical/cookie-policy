import test from "node:test";
import assert from "node:assert/strict";
import { content, controlsContent } from "../src/js/content.js";
import { OPTIONAL_CATEGORIES } from "../src/js/preferences.js";

const LANGUAGES = ["default", "zh", "ja"];
const POLICY = 'href="https://ubuntu.com/legal/data-privacy?cp=hide#cookies"';

test("categories are in order and only essential has no switch", () => {
  assert.deepEqual(
    controlsContent.map(({ id }) => id),
    ["essential", ...OPTIONAL_CATEGORIES]
  );
  assert.deepEqual(
    controlsContent.map(({ enableSwitcher }) => enableSwitcher),
    [false, true, true, true]
  );
});

test("category titles are translated", () => {
  const titles = (language) =>
    controlsContent.map((control) => control.content[language].title);
  assert.deepEqual(titles("default"), ["Strictly Necessary", "Functional", "Performance", "Advertising"]);
  assert.deepEqual(titles("zh"), ["严格必要类", "功能类", "性能类", "广告类"]);
  assert.deepEqual(titles("ja"), ["必須", "機能的", "パフォーマンス", "広告"]);
});

test("every language is complete, linked and free of typos", () => {
  for (const language of LANGUAGES) {
    const { notification, manager } = content[language];
    assert.deepEqual(Object.keys(notification).sort(), [
      "body1", "body2", "buttonAcceptAll", "buttonAcceptEssential", "buttonManage", "title",
    ]);
    assert.deepEqual(Object.keys(manager).sort(), [
      "SavePreferences", "acceptAll", "body1", "body2", "title",
    ]);
    assert.ok(notification.body1.includes(POLICY));
    assert.ok(manager.body1.includes(POLICY));
    assert.ok(controlsContent[0].content[language].activeText);

    const strings = [
      ...Object.values(notification),
      ...Object.values(manager),
      ...controlsContent.flatMap((control) => Object.values(control.content[language])),
    ];
    for (const text of strings) {
      assert.ok(text.trim());
      assert.doesNotMatch(text, /cookie s(?![a-z])|c?Ccookie|cCookie|,,| {2}/);
    }
  }
});
