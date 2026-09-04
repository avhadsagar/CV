import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { SectionHeading } from '../section-heading/section-heading';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-education',
  imports: [SectionHeading, RevealDirective],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
  readonly profile = PROFILE;
}
