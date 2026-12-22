import { isPlatformBrowser } from '@angular/common';
import { Component, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { SectionHeading } from '../section-heading/section-heading';
import { RevealDirective } from '../../directives/reveal.directive';

type CopyField = 'email' | 'phone' | null;

@Component({
  selector: 'app-contact',
  imports: [SectionHeading, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnDestroy {
  readonly profile = PROFILE;
  private readonly platformId = inject(PLATFORM_ID);

  readonly copiedField = signal<CopyField>(null);
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnDestroy(): void {
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  async copyValue(value: string, field: Exclude<CopyField, null>): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      this.copiedField.set(field);
      if (this.copyTimer) {
        clearTimeout(this.copyTimer);
      }
      this.copyTimer = setTimeout(() => this.copiedField.set(null), 2000);
    } catch {
      this.copiedField.set(null);
    }
  }
}
