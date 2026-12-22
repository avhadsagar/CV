import { isPlatformBrowser } from '@angular/common';
import { Component, HostListener, PLATFORM_ID, inject, signal } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly profile = PROFILE;
  readonly scroll = inject(ScrollService);
  private readonly platformId = inject(PLATFORM_ID);
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly progress = signal(0);

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const scrollTop = window.scrollY;
    this.scrolled.set(scrollTop > 12);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0);
  }

  goTo(id: string): void {
    this.menuOpen.set(false);
    this.scroll.scrollTo(id);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
