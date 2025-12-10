import { Component, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'app-animated-box',
  template: `<ng-content />`,
  styles: `
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 8rem;
      height: 8rem;
      border-radius: 0.5rem;
      color: white;
      font-weight: bold;
      background-color: rgb(59 130 246);
    }
  `,
})
export class AnimatedBox {
  private readonly elementRef = inject(ElementRef<Element>);

  getElement(): Element {
    return this.elementRef.nativeElement;
  }
}
