import {
  disableButtons,
  handleClose,
  getContent,
} from "./utils.js";

export class Notification {
  constructor(container, renderManager, destroyComponent) {
    this.container = container;
    this.renderManager = renderManager;
    this.destroyComponent = destroyComponent;
  }

  getNotificationMarkup(language) {
    const notificationContent = getContent(language).notification;
    const notification = `
      <div class="p-modal cookie-notification-modal" id="modal">
        <div class="p-modal__dialog" role="dialog" aria-labelledby="cookie-policy-title" aria-describedby="cookie-policy-content">
          <header class="p-modal__header grid-row">
            <h2 class="p-modal__title p-heading--4" id="cookie-policy-title">${notificationContent.title}</h2>
          </header>
          <div id="cookie-policy-content" class="grid-row cookie-notification-content">
            <div class="cookie-notification-text">
              <p class="u-no-max-width">${notificationContent.body1}<br>${notificationContent.body2}</p>
            </div>
            <div class="cookie-notification-buttons">
              <button class="p-button--link js-manage">${notificationContent.buttonManage}</button>
              <button class="p-button js-accept-essential">${notificationContent.buttonAcceptEssential}</button>
              <button class="p-button--positive js-close-all" id="cookie-policy-button-accept-all">${notificationContent.buttonAcceptAll}</button>
            </div>
          </div>
        </div>
      </div>`;

    return notification;
  }

  render(language) {
    this.container.innerHTML = this.getNotificationMarkup(language);
    this.initaliseListeners();
  }

  initaliseListeners() {
    this.container
      .querySelector(".js-close-all")
      .addEventListener("click", () => {
        disableButtons(this.container);
        handleClose("all", this.destroyComponent)();
      });

    this.container
      .querySelector(".js-accept-essential")
      .addEventListener("click", () => {
        disableButtons(this.container);
        handleClose("essential", this.destroyComponent)();
      });

    this.container
      .querySelector(".js-manage")
      .addEventListener("click", () => {
        this.renderManager();
      });
  }
}
