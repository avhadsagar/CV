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

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.scrolled.set(window.scrollY > 12);
  }

  goTo(id: string): void {
    this.menuOpen.set(false);
    this.scroll.scrollTo(id);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
