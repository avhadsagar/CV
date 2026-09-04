import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { SectionHeading } from '../section-heading/section-heading';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [SectionHeading, RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly profile = PROFILE;
}
