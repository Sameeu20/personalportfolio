import { Component } from '@angular/core';
import { Button } from '../../shared/button/button';
import { PROFILE } from '../../../../core/content';

@Component({
  selector: 'app-hero',
  imports: [Button],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly p = PROFILE;
}
