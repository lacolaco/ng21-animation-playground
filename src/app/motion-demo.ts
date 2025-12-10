import { Component, signal, AnimationCallbackEvent } from '@angular/core';
import { AnimatedBox } from './animated-box';
import { animate } from 'motion';

@Component({
  selector: 'app-motion-demo',
  imports: [AnimatedBox],
  templateUrl: './motion-demo.html',
  styleUrl: './motion-demo.css',
})
export class MotionDemo {
  protected readonly items = signal([1]);

  protected runFadeAnimation(box: AnimatedBox): void {
    animate(box.getElement(), { opacity: [0, 1] }, { duration: 0.6, ease: 'easeInOut' });
  }

  protected runSlideAnimation(box: AnimatedBox): void {
    animate(box.getElement(), { x: [-100, 0], opacity: [0, 1] }, { duration: 0.5, ease: 'easeOut' });
  }

  protected runScaleAnimation(box: AnimatedBox): void {
    animate(
      box.getElement(),
      { scale: [0.5, 1.2, 1], rotate: [0, 360] },
      { duration: 0.8, ease: 'easeInOut' }
    );
  }

  protected runSpringAnimation(box: AnimatedBox): void {
    animate(box.getElement(), { rotate: 90 }, { type: 'spring', repeat: Infinity, repeatDelay: 0.2 });
  }

  protected toggleItem(): void {
    this.items.update((current) => (current.length === 1 ? [1, 2] : [1]));
  }

  protected onItemEnter(box: AnimatedBox, event: AnimationCallbackEvent): void {
    const element = box.getElement() as HTMLElement;
    element.style.opacity = '0';
    animate(element, { opacity: [0, 1] }, { duration: 0.3 }).finished.then(() => {
      event.animationComplete();
    });
  }

  protected onItemLeave(box: AnimatedBox, event: AnimationCallbackEvent): void {
    animate(box.getElement(), { opacity: [1, 0] }, { duration: 0.3 }).finished.then(() => {
      event.animationComplete();
    });
  }
}
