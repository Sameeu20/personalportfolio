import { Directive, ElementRef, OnDestroy, OnInit, Renderer2, Input } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  private observer?: IntersectionObserver;
  @Input('appScrollReveal') animationClass = 'animate-fade-in-up';
  
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    this.renderer.addClass(this.el.nativeElement, 'opacity-0');
    
    const observer = (this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.renderer.removeClass(this.el.nativeElement, 'opacity-0');
          this.renderer.addClass(this.el.nativeElement, this.animationClass);
        } else {
          this.renderer.removeClass(this.el.nativeElement, this.animationClass);
          this.renderer.addClass(this.el.nativeElement, 'opacity-0');
        }
      });
    }, { threshold: 0.1 }));
    
    observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
