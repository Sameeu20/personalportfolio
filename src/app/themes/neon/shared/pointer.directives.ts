import { Directive, ElementRef, inject, input } from '@angular/core';

const finePointer = () => typeof window !== 'undefined' && matchMedia('(pointer: fine)').matches;

/** Button gently follows the cursor while hovered. */
@Directive({
  selector: '[magnetic]',
  host: {
    class: 'magnetic',
    '(pointermove)': 'move($event)',
    '(pointerleave)': 'reset()',
  },
})
export class MagneticDirective {
  readonly strength = input(0.3, { alias: 'magnetic', transform: (v: unknown) => Number(v) || 0.3 });
  private el = inject(ElementRef<HTMLElement>);

  move(e: PointerEvent) {
    if (!finePointer()) return;
    const r = this.el.nativeElement.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * this.strength();
    const y = (e.clientY - r.top - r.height / 2) * this.strength();
    this.el.nativeElement.style.transform = `translate(${x}px, ${y}px)`;
  }

  reset() {
    this.el.nativeElement.style.transform = '';
  }
}

/** 3D tilt plus a spotlight that follows the cursor (uses --mx / --my CSS vars). */
@Directive({
  selector: '[tilt]',
  host: {
    class: 'tilt',
    '(pointermove)': 'move($event)',
    '(pointerleave)': 'reset()',
  },
})
export class TiltDirective {
  readonly max = input(8, { alias: 'tilt', transform: (v: unknown) => Number(v) || 8 });
  private el = inject(ElementRef<HTMLElement>);

  move(e: PointerEvent) {
    const node = this.el.nativeElement;
    const r = node.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    node.style.setProperty('--mx', `${px * 100}%`);
    node.style.setProperty('--my', `${py * 100}%`);
    if (!finePointer()) return;
    node.style.setProperty('--rx', `${(0.5 - py) * this.max()}deg`);
    node.style.setProperty('--ry', `${(px - 0.5) * this.max()}deg`);
  }

  reset() {
    const s = this.el.nativeElement.style;
    s.setProperty('--rx', '0deg');
    s.setProperty('--ry', '0deg');
  }
}
