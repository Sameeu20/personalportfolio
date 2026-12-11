import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Input() text: string = '';
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() href: string = '';
  @Input() newTab: boolean = false;
}
