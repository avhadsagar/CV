import { isPlatformBrowser } from '@angular/common';
import { Component, HostListener, OnDestroy, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PROFILE } from '../../data/profile.data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnDestroy {
  readonly profile = PROFILE;
  private readonly scroll = inject(ScrollService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly sanitizer = inject(DomSanitizer);

  readonly displayedRole = signal(this.profile.roles[0] ?? this.profile.title);
  readonly cvPreviewOpen = signal(false);
  readonly safeCvUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    this.profile.cvPath,
  );

  private timer: ReturnType<typeof setTimeout> | null = null;
  private roleIndex = 0;
  private charIndex = this.displayedRole().length;
  private deleting = false;

  constructor() {
    afterNextRender(() => this.startTyping());
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.cvPreviewOpen()) {
      this.closeCvPreview();
    }
  }

  goToContact(): void {
    this.scroll.scrollTo('contact');
  }

  openCvPreview(): void {
    this.cvPreviewOpen.set(true);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }

  closeCvPreview(): void {
    this.cvPreviewOpen.set(false);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  private startTyping(): void {
    if (!isPlatformBrowser(this.platformId) || this.profile.roles.length < 2) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    this.timer = setTimeout(() => this.stepTyping(), 1800);
  }

  private stepTyping(): void {
    const current = this.profile.roles[this.roleIndex];
    if (this.deleting) {
      this.charIndex -= 1;
      this.displayedRole.set(current.slice(0, this.charIndex));
      if (this.charIndex === 0) {
        this.deleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.profile.roles.length;
        this.timer = setTimeout(() => this.stepTyping(), 320);
        return;
      }
      this.timer = setTimeout(() => this.stepTyping(), 45);
      return;
    }

    this.charIndex += 1;
    this.displayedRole.set(current.slice(0, this.charIndex));
    if (this.charIndex === current.length) {
      this.deleting = true;
      this.timer = setTimeout(() => this.stepTyping(), 1900);
      return;
    }
    this.timer = setTimeout(() => this.stepTyping(), 85);
  }
}
