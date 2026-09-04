import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, HostListener, inject, OnDestroy, PLATFORM_ID, signal } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Experience } from './components/experience/experience';
import { Education } from './components/education/education';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { CursorGlow } from './components/cursor-glow/cursor-glow';
import { SectionSpyService } from './services/section-spy.service';
import { ScrollService } from './services/scroll.service';
import { PROFILE } from './data/profile.data';

@Component({
  selector: 'app-root',
  imports: [CursorGlow, Navbar, Hero, About, Skills, Projects, Experience, Education, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnDestroy {
  private readonly spy = inject(SectionSpyService);
  private readonly scroll = inject(ScrollService);
  private readonly platformId = inject(PLATFORM_ID);
  readonly showToTop = signal(false);

  constructor() {
    afterNextRender(() => {
      this.spy.observe(PROFILE.navItems.map((item) => item.id));
      this.updateToTopVisibility();
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateToTopVisibility();
  }

  backToTop(): void {
    this.scroll.scrollTo('home');
  }

  ngOnDestroy(): void {
    this.spy.disconnect();
  }

  private updateToTopVisibility(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.showToTop.set(window.scrollY > 280);
  }
}
