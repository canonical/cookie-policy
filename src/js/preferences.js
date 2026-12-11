export const DEFAULT_CONSENT = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
  functionality_storage: "denied",
  personalization_storage: "denied",
  security_storage: "denied",
};

// The Google consent keys granted by each optional category
const CATEGORY_CONSENT = {
  functionality: ["functionality_storage", "personalization_storage"],
  performance: ["analytics_storage"],
  advertising: ["ad_storage", "ad_user_data", "ad_personalization"],
};

// The optional categories are levels, lowest first, and each one includes the
// levels below it: Performance needs Functionality, and ads can't be tracked
// without the site activity that Performance records
export const OPTIONAL_CATEGORIES = Object.keys(CATEGORY_CONSENT);

/**
 * Gives a category's level.
 * @param {string} id - A category ID.
 * @returns {number} - Its position in OPTIONAL_CATEGORIES, or -1 for essential.
 */
export const levelOf = (id) => OPTIONAL_CATEGORIES.indexOf(id);

/**
 * Reads the optional categories accepted in a `_cookies_accepted` value.
 * @param {*} value - The cookie value: "essential", "all" or a category ID.
 * @returns {string[]} - The accepted category IDs, lowest level first.
 */
export const parsePreferences = (value) => {
  const level = value === "all" ? OPTIONAL_CATEGORIES.length - 1 : levelOf(value);
  return OPTIONAL_CATEGORIES.slice(0, level + 1);
};

/**
 * Builds the `_cookies_accepted` value for the accepted optional categories.
 * The highest level accepted decides it, as it includes the levels below.
 * @param {string[]} ids - The accepted category IDs, in any order.
 * @returns {string} - "essential", "functionality", "performance" or "all".
 */
export const serializePreferences = (ids) => {
  const level = Math.max(-1, ...ids.map(levelOf));

  if (level === -1) return "essential";
  if (level === OPTIONAL_CATEGORIES.length - 1) return "all";
  return OPTIONAL_CATEGORIES[level];
};

/**
 * Maps a `_cookies_accepted` value to Google consent settings.
 * @param {*} value - The cookie value.
 * @returns {Object} - The state of every Google consent key.
 */
export const getConsent = (value) => {
  const consent = { ...DEFAULT_CONSENT, security_storage: "granted" };

  parsePreferences(value).forEach((id) => {
    CATEGORY_CONSENT[id].forEach((key) => {
      consent[key] = "granted";
    });
  });

  return consent;
};
