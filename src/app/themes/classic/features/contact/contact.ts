import { Component } from '@angular/core';
import { PROFILE } from '../../../../core/content';
import { Button } from '../../shared/button/button';
import { ScrollRevealDirective } from '../../shared/scroll-reveal/scroll-reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [Button, ScrollRevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly p = PROFILE;
}
