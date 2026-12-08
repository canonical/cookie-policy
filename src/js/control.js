import { getControlsContent, getCookie } from "./utils.js";
import { parsePreferences } from "./preferences.js";

export class Control {
  constructor(details, container, language) {
    this.language = language;
    this.id = details.id;
    this.title = getControlsContent(details, language).title;
    this.description = getControlsContent(details, language).description;
    this.activeText = getControlsContent(details, language).activeText;
    this.enableSwitcher = details.enableSwitcher;
    this.container = container;
    this.element;
    this.onChange = details.onChange || (() => {});

    // Rendering off the bat here as this is a dumb component.
    // It saves creating a variable and calling .render() on it.
    this.render();
  }

  render() {
    const isChecked = this.cookieIsTrue();

    const control = document.createElement("div");
    control.innerHTML = `
    <li class="controls p-accordion__group">                
      <div role="heading" aria-level="3" class="p-accordion__heading">
        <button type="button" class="p-accordion__tab" id="${this.id}-tab" aria-controls="${this.id}-section" aria-expanded="false">
          <span class="p-heading--5 u-no-padding--top u-no-margin--bottom" style="margin-right: 1rem;">${this.title}</span>
          ${
            !this.enableSwitcher ? 
            `<span class="p-accordion__switch u-text--muted u-align--right">${this.activeText}</span>` : `
            ${
            `<label class="p-accordion__switch u-align--right u-no-margin--bottom p-switch">
              <input type="checkbox" class="p-switch__input js-${this.id}-switch" aria-label="${this.title}" ${isChecked ? "checked" : ""}>
              <span class="p-switch__slider"></span>
            </label>
            `
          }
        `}
        </button>
        
      </div>
      <section class="p-accordion__panel" id="${this.id}-section" aria-hidden="true" aria-labelledby="${this.id}-tab">
        <p>${this.description}</p>
      </section>
    </li>
    <hr class="p-rule--muted" />
    `;
    this.container.appendChild(control);
    this.element = control.querySelector(`.js-${this.id}-switch`);
    this.element?.addEventListener("change", this.onChange);
  }

  cookieIsTrue() {
    return parsePreferences(getCookie("_cookies_accepted=")).includes(this.id);
  }

  // The check should be false by default
  isChecked() {
    return this.element ? this.element.checked : false;
  }

  // Returns whether the switch changed, so the caller knows it will animate
  setChecked(checked) {
    if (!this.element || this.element.checked === checked) return false;
    this.element.checked = checked;
    return true;
  }

  getId() {
    return this.id;
  }
}
