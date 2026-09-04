import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { SectionHeading } from '../section-heading/section-heading';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [SectionHeading, RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly profile = PROFILE;
}
