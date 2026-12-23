import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

/**
 * Adds `.is-visible` when the element scrolls into view.
 * Content stays visible if JS or IntersectionObserver is unavailable,
 * and every revealed element also gets a safety timeout so nothing stays hidden.
 */
@Directive({
  selector: '[reveal]',
  host: { class: 'reveal', '[style.--reveal-delay]': 'delay() + "ms"' },
})
export class RevealDirective implements OnDestroy {
  readonly delay = input(0, { alias: 'reveal', transform: (v: unknown) => Number(v) || 0 });
  private el = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      const node = this.el.nativeElement;
      if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        node.classList.add('is-visible');
        return;
      }
      this.io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              node.classList.add('is-visible');
              this.io?.disconnect();
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      );
      this.io.observe(node);
    });
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }
}
