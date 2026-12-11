import { content } from "./content.js";
import { postUpdatedPreferences } from "./api.js";
import {
  DEFAULT_CONSENT,
  getConsent,
  parsePreferences,
} from "./preferences.js";

export const setCookie = (key, value) => {
  const d = new Date();
  d.setTime(d.getTime() + 365 * 24 * 60 * 60 * 1000);
  const expires = "expires=" + d.toUTCString();
  const samesite = "samesite=lax;";
  const path = "path=/;";
  document.cookie =
    key + value + "; " + expires + "; " + samesite + path;
  if (enabledTracking(value)) {
    pushPageview();
  }
};

export const getCookie = (targetCookie) => {
  const splitArray = document.cookie.split(";");
  let cookieValue = "";
  let currentCookieValue = "";
  for (let i = 0; i < splitArray.length; i++) {
    let cookie = splitArray[i];
    while (cookie.charAt(0) == " ") {
      cookie = cookie.substring(1);
    }
    currentCookieValue = cookie.substring(targetCookie.length, cookie.length);
    if (cookie.indexOf(targetCookie) === 0 && currentCookieValue !== "true") {
      cookieValue = currentCookieValue;
    }
  }
  return cookieValue;
};

export const preferenceNotSelected = () => {
  const cookieValue = getCookie("_cookies_accepted=");
  // Skip a value of "true" and "unset" to override old existing cookies
  if (cookieValue && cookieValue != "true" && cookieValue != "unset") {
    return false;
  } else {
    return true;
  }
};

export const hideSpecified = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const cpQuery = urlParams.get("cp");

  if (cpQuery === "hide") {
    return true;
  } else {
    return false;
  }
};

export const getContent = (language) => {
  if (content[language]) {
    return content[language];
  } else {
    return content["default"];
  }
};

export const getControlsContent = (details, language) => {
  if (details.content[language]) {
    return details.content[language];
  } else {
    return details.content["default"];
  }
};

export const addGoogleConsentMode = () => {
  // Check for existing gtag before adding the default script
  if (!window.gtag) {
    // Run the script to define gtag
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      dataLayer.push(arguments);
    };

    // Set default consent to 'denied' as a placeholder
    window.gtag("consent", "default", DEFAULT_CONSENT);
  }
};

export const loadConsentFromCookie = () => {
  const cookieValue = getCookie("_cookies_accepted=");
  cookieValue && setGoogleConsentPreferences(cookieValue);
};

export const setGoogleConsentPreferences = (selectedPreference) => {
  runConsentScript(getConsent(selectedPreference));
};

const runConsentScript = (consentObject) => {
  // Update preferences
  window.gtag("consent", "update", consentObject);
};

const pushPageview = () => {
  if (typeof dataLayer === "object") {
    dataLayer.push({ event: "pageview" });
  }
};

const enabledTracking = (selectedPreference) => {
  return parsePreferences(selectedPreference).includes("performance");
};

    
/**
  Toggles the necessary aria- attributes' values on the accordion panels
  and handles to show or hide them.
  @param {HTMLElement} element The tab that acts as the handles.
  @param {Boolean} show Whether to show or hide the accordion panel.
*/
function toggleExpanded(element, show) {
  let target = document.getElementById(element.getAttribute('aria-controls'));

  if (target) {
    element.setAttribute('aria-expanded', show);
    target.setAttribute('aria-hidden', !show);
  }
}

/**
  Attaches event listeners for the accordion open and close click events.
  @param {HTMLElement} accordionContainer The accordion container element.
*/
export const setupAccordion = (accordionContainer) => {
  // Finds any open panels within the container and closes them.
  function closeAllPanels() {
    let openPanels = accordionContainer.querySelectorAll('[aria-expanded=true]');

    for (let i = 0, l = openPanels.length; i < l; i++) {
      toggleExpanded(openPanels[i], false);
    }
  }

  // Set up an event listener on the container so that panels can be added
  // and removed and events do not need to be managed separately.
  accordionContainer.addEventListener('click', function(event) {
    let target = event.target;

    if (target.closest) {
      target = target.closest('[class*="p-accordion__tab"]');
    }

    if (target) {
      let isTargetOpen = target.getAttribute('aria-expanded') === 'true';

      // Toggle visibility of the target panel.
      toggleExpanded(target, !isTargetOpen);
    }
  });
}


/**
 * Disables every button, so a choice can't be changed while it is being saved.
 * @param {HTMLElement} container - The element that contains the buttons.
 */
export const disableButtons = (container) => {
  container.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
  });
};

/**
 * Handles closing the notification/modal with a specific preference.
 * If available, POSTs the preferences to shared cookie service.
 * @param {string} preference - The cookie preference (e.g., "essential" or "all").
 * @param {Function} destroyComponent - The function to destroy the component.
 * @returns {Function} - The event handler function.
 */
export const handleClose = (preference, destroyComponent) => async () => {
  setCookie("_cookies_accepted=", preference);

  try {
    const data = await postUpdatedPreferences();
    setCookie("_cookies_freshness_ts=", data.cookies_freshness_ts);
  } catch (error) {
    setCookie("_cookies_set_offline=", true);
    console.error("Error saving preferences:", error);
  }

  setGoogleConsentPreferences(preference);
  destroyComponent();
};
