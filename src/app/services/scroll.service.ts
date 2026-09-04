import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly activeSection = signal('home');

  scrollTo(id: string): void {
    if (typeof document === 'undefined') {
      return;
    }

    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.activeSection.set(id);
  }

  setActiveSection(id: string): void {
    this.activeSection.set(id);
  }
}
