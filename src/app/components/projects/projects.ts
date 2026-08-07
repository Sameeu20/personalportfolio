import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  openLink(url: string) {
    window.open(url, '_blank');
  }

  scrollTo(hash: string) {
    window.location.hash = hash;
  }
}
