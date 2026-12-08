import {
  setCookie,
  getContent,
  setGoogleConsentPreferences,
  setupAccordion,
  disableButtons,
  handleClose,
} from "./utils.js";
import { Control } from "./control.js";
import { controlsContent } from "./content.js";
import { postUpdatedPreferences } from "./api.js";
import {
  serializePreferences,
  CATEGORY_REQUIRES,
  categoriesRequiring,
} from "./preferences.js";

// Matches the "slow" transition on Vanilla's p-switch
const SWITCH_TRANSITION_MS = 500;

export class Manager {
  constructor(container, destroyComponent) {
    this.container = container;
    this.controlsStore = [];
    this.destroyComponent = destroyComponent;
  }

  getManagerMarkup(language) {
    const managerContent = getContent(language).manager;
    const manager = `
      <div class="p-modal cookie-manager-modal" id="modal">
        <section class="p-modal__dialog" role="dialog" aria-labelledby="cookie-policy-title" aria-describedby="cookie-policy-content">
          <header class="p-modal__header">
            <h2 class="p-modal__title p-heading--4" id="cookie-policy-title">${managerContent.title}</h2>
          </header>
          <div id="cookie-policy-content">
            <p class="cookie-manager-text u-no-max-width">${managerContent.body1}</p>
            <p class="cookie-manager-text u-no-max-width">${managerContent.body2}</p>
            <aside class="p-accordion">
              <ul class="p-accordion__list controls">
              </ul>
            </aside>
            <div class="cookie-manager-buttons">
              <button class="p-button--positive js-close" id="cookie-policy-button-accept-all">${managerContent.acceptAll}</button>
              <button class="p-button js-save-preferences">${managerContent.SavePreferences}</button>
            </div>
          </div>
        </section>
      </div>`;

    return manager;
  }

  render(language) {
    this.container.innerHTML = this.getManagerMarkup(language);
    const controlsContainer = this.container.querySelector(".controls");
    controlsContent.forEach((controlDetails) => {
      const control = new Control(
        {
          ...controlDetails,
          onChange: () => this.onSwitchChange(controlDetails.id),
        },
        controlsContainer,
        language
      );
      this.controlsStore.push(control);
    });
    this.updateAcceptButton();
    this.initaliseListeners();
  }

  /**
   * Keeps the switches consistent with the categories each one requires.
   * Turning a switch on turns on what it requires, and turning one off turns
   * off whatever requires it.
   * @param {string} id - The ID of the switch the visitor changed.
   */
  onSwitchChange(id) {
    const changed = this.controlsStore.find((control) => control.getId() === id);
    const linked = changed.isChecked()
      ? CATEGORY_REQUIRES[id] || []
      : categoriesRequiring(id);

    this.controlsStore
      .filter((control) => linked.includes(control.getId()))
      .forEach((control) => control.setChecked(changed.isChecked()));
    this.updateAcceptButton();
  }

  updateAcceptButton() {
    const allChecked = this.controlsStore
      .filter((control) => control.getId() !== "essential")
      .every((control) => control.isChecked());
    const button = this.container.querySelector(".js-close");
    button.style.display = allChecked ? "none" : "inline-block";
  }

  /**
   * Turns on every switch that's off, so visitors see what "Accept all" chose.
   * @returns {Promise} - Resolves once the switches have finished sliding.
   */
  switchAllOn() {
    const turnedOn = this.controlsStore.filter((control) => control.setChecked(true));
    const reduceMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!turnedOn.length || reduceMotion) return Promise.resolve();

    // Stop visitors turning a switch back off while it slides
    this.container.querySelector(".controls")?.setAttribute("inert", "");
    return new Promise((resolve) =>
      setTimeout(resolve, SWITCH_TRANSITION_MS)
    );
  }

  initaliseListeners() {
    this.container
      .querySelector(".js-close")
      .addEventListener("click", () => {
        // Only the actions, so the switches don't fade while they slide
        disableButtons(this.container.querySelector(".cookie-manager-buttons"));
        const switched = this.switchAllOn();
        handleClose("all", () => switched.then(this.destroyComponent))();
      });
    
    // Setup all accordions on the page
    let accordions = document.querySelectorAll('.p-accordion');
    for (let i = 0, l = accordions.length; i < l; i++) {
      setupAccordion(accordions[i]);
    }
    this.container
      .querySelector(".js-save-preferences")
      .addEventListener("click", () => {
        this.savePreferences();
        this.destroyComponent();
      });
  }

  async savePreferences() {
    const preference = serializePreferences(
      this.controlsStore
        .filter((control) => control.isChecked())
        .map((control) => control.getId())
    );
    setCookie("_cookies_accepted=", preference);

    try {
      const data = await postUpdatedPreferences();
      setCookie("_cookies_freshness_ts=", data.cookies_freshness_ts);
    } catch (error) {
      setCookie("_cookies_set_offline=", true);
      console.error("Error saving preferences:", error);
    }

    setGoogleConsentPreferences(preference);
  }
}