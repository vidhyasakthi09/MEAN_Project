import { Injectable } from '@angular/core';

declare var componentHandler: any;

@Injectable({
  providedIn: 'root'
})
export class MdlService {

  constructor() { }

  /**
   * Upgrade all MDL components in the DOM
   */
  public upgradeDom(): void {
    if (typeof componentHandler !== 'undefined') {
      componentHandler.upgradeDom();
    }
  }

  /**
   * Upgrade a specific element
   */
  public upgradeElement(element: HTMLElement): void {
    if (typeof componentHandler !== 'undefined' && element) {
      componentHandler.upgradeElement(element);
    }
  }

  /**
   * Upgrade all elements in a container
   */
  public upgradeElements(container: HTMLElement): void {
    if (typeof componentHandler !== 'undefined' && container) {
      componentHandler.upgradeElements(container);
    }
  }
}
