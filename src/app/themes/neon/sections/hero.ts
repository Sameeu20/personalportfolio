import { Component } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';
import { Nav } from './nav';

@Component({
  selector: 'app-hero',
  imports: [Nav],
  template: `
    <section id="top" class="hero" aria-labelledby="hero-title">
      <app-nav />
      <div class="hero__inner wrap">
        <div class="hero__copy">
          <h1 id="hero-title">
            <span>Java back ends. </span>
            <span>Angular </span>
            <span>front ends.</span>
          </h1>
          <p class="hero__lead">
            I'm {{ p.name }}, a software developer at UST in Kochi, India. I build Spring Boot and
            gRPC services for Equifax's commercial platform.
            @if (p.available) {
              I'm open to a new role.
            }
          </p>
          <div class="hero__actions">
            <a class="btn" [href]="'mailto:' + p.email">Email me about a role</a>
            <a class="link" [href]="p.resume" target="_blank" rel="noopener">Read my resume</a>
          </div>
        </div>
        <img
          class="hero__photo"
          src="assets/profile-cutout.webp"
          [alt]="p.name + ', smiling, in glasses and a cream blazer'"
          width="794"
          height="838"
          fetchpriority="high"
        />
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly p = PROFILE;
}
