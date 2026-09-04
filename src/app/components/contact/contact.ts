import { Component } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { SectionHeading } from '../section-heading/section-heading';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [SectionHeading, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly profile = PROFILE;
}
