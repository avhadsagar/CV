import { Injectable, NgZone, inject } from '@angular/core';
import { ScrollService } from './scroll.service';

@Injectable({ providedIn: 'root' })
export class SectionSpyService {
  private readonly scroll = inject(ScrollService);
  private readonly zone = inject(NgZone);
  private observer?: IntersectionObserver;

  observe(sectionIds: string[]): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.disconnect();

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) {
          return;
        }

        const id = (visible.target as HTMLElement).id;
        this.zone.run(() => this.scroll.setActiveSection(id));
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: [0.15, 0.35, 0.6],
      },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        this.observer?.observe(el);
      }
    });
  }

  disconnect(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }
}
