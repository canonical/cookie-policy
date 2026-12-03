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

const SEPARATOR = ".";

export const OPTIONAL_CATEGORIES = Object.keys(CATEGORY_CONSENT);

/**
 * Reads the optional categories accepted in a `_cookies_accepted` value.
 * @param {*} value - The cookie value (e.g., "all" or "performance.advertising").
 * @returns {string[]} - Known category IDs, in category order.
 */
export const parsePreferences = (value) => {
  if (typeof value !== "string") return [];
  if (value === "all") return [...OPTIONAL_CATEGORIES];

  const ids = value.split(SEPARATOR);
  return OPTIONAL_CATEGORIES.filter((id) => ids.includes(id));
};

/**
 * Builds the `_cookies_accepted` value for the accepted optional categories.
 * @param {string[]} ids - The accepted category IDs, in any order.
 * @returns {string} - "essential", "all" or the category IDs joined with ".".
 */
export const serializePreferences = (ids) => {
  const accepted = OPTIONAL_CATEGORIES.filter((id) => ids.includes(id));

  if (accepted.length === 0) return "essential";
  if (accepted.length === OPTIONAL_CATEGORIES.length) return "all";
  return accepted.join(SEPARATOR);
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
