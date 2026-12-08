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

// Categories that only work alongside others: ads can't be tracked without
// the site activity that Functionality and Performance record
export const CATEGORY_REQUIRES = {
  advertising: ["functionality", "performance"],
};

const SEPARATOR = ".";

export const OPTIONAL_CATEGORIES = Object.keys(CATEGORY_CONSENT);

/**
 * Adds every category that the given categories require.
 * @param {string[]} ids - Category IDs.
 * @returns {string[]} - The IDs plus the categories they require.
 */
export const withRequiredCategories = (ids) => [
  ...ids,
  ...ids.flatMap((id) => CATEGORY_REQUIRES[id] || []),
];

/**
 * Lists the categories that require the given category.
 * @param {string} id - A category ID.
 * @returns {string[]} - The IDs of the categories that require it.
 */
export const categoriesRequiring = (id) =>
  Object.keys(CATEGORY_REQUIRES).filter((other) =>
    CATEGORY_REQUIRES[other].includes(id)
  );

/**
 * Reads the optional categories accepted in a `_cookies_accepted` value.
 * Categories that another accepted category requires are included too.
 * @param {*} value - The cookie value (e.g., "all" or "functionality.performance").
 * @returns {string[]} - Known category IDs, in category order.
 */
export const parsePreferences = (value) => {
  if (typeof value !== "string") return [];
  if (value === "all") return [...OPTIONAL_CATEGORIES];

  const ids = withRequiredCategories(value.split(SEPARATOR));
  return OPTIONAL_CATEGORIES.filter((id) => ids.includes(id));
};

/**
 * Builds the `_cookies_accepted` value for the accepted optional categories.
 * Categories that another accepted category requires are included too.
 * @param {string[]} ids - The accepted category IDs, in any order.
 * @returns {string} - "essential", "all" or the category IDs joined with ".".
 */
export const serializePreferences = (ids) => {
  const required = withRequiredCategories(ids);
  const accepted = OPTIONAL_CATEGORIES.filter((id) => required.includes(id));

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
