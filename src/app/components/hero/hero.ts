import { Component, inject } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly profile = PROFILE;
  private readonly scroll = inject(ScrollService);

  goToContact(): void {
    this.scroll.scrollTo('contact');
  }
}
