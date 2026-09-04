import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-cursor-glow',
  templateUrl: './cursor-glow.html',
  styleUrl: './cursor-glow.css',
})
export class CursorGlow implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ring = viewChild<ElementRef<HTMLElement>>('ring');
  private readonly dot = viewChild<ElementRef<HTMLElement>>('dot');

  private mouseX = 0;
  private mouseY = 0;
  private ringX = 0;
  private ringY = 0;
  private primed = false;
  private frame = 0;
  private enabled = false;

  constructor() {
    afterNextRender(() => this.start());
  }

  ngOnDestroy(): void {
    this.stop();
  }

  private start(): void {
    if (!isPlatformBrowser(this.platformId) || this.shouldSkip()) {
      return;
    }

    this.enabled = true;
    document.documentElement.classList.add('has-cursor-glow');
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
    window.addEventListener('pointerup', this.onPointerUp, { passive: true });
    document.addEventListener('mouseover', this.onMouseOver, { passive: true });
    document.addEventListener('mouseout', this.onMouseOut, { passive: true });
    document.addEventListener('mouseleave', this.onLeave, { passive: true });
    this.frame = requestAnimationFrame(this.tick);
  }

  private stop(): void {
    if (!this.enabled) {
      return;
    }

    this.enabled = false;
    document.documentElement.classList.remove('has-cursor-glow');
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointerup', this.onPointerUp);
    document.removeEventListener('mouseover', this.onMouseOver);
    document.removeEventListener('mouseout', this.onMouseOut);
    document.removeEventListener('mouseleave', this.onLeave);
    cancelAnimationFrame(this.frame);
  }

  private shouldSkip(): boolean {
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  private readonly onPointerMove = (event: PointerEvent): void => {
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;
    if (!this.primed) {
      this.ringX = event.clientX;
      this.ringY = event.clientY;
      this.primed = true;
    }
    this.setVisible(true);
  };

  private readonly onPointerDown = (): void => {
    this.ring()?.nativeElement.classList.add('is-down');
  };

  private readonly onPointerUp = (): void => {
    this.ring()?.nativeElement.classList.remove('is-down');
  };

  private readonly onMouseOver = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }
    const interactive = target.closest('a, button, input, textarea, select, label, [role="button"]');
    this.ring()?.nativeElement.classList.toggle('is-hover', !!interactive);
  };

  private readonly onMouseOut = (event: MouseEvent): void => {
    if (event.relatedTarget) {
      return;
    }
    this.setVisible(false);
  };

  private readonly onLeave = (): void => {
    this.setVisible(false);
  };

  private readonly tick = (): void => {
    this.ringX += (this.mouseX - this.ringX) * 0.18;
    this.ringY += (this.mouseY - this.ringY) * 0.18;

    const ringEl = this.ring()?.nativeElement;
    const dotEl = this.dot()?.nativeElement;
    if (ringEl) {
      ringEl.style.transform = `translate3d(${this.ringX}px, ${this.ringY}px, 0)`;
    }
    if (dotEl) {
      dotEl.style.transform = `translate3d(${this.mouseX}px, ${this.mouseY}px, 0)`;
    }

    this.frame = requestAnimationFrame(this.tick);
  };

  private setVisible(visible: boolean): void {
    this.ring()?.nativeElement.classList.toggle('is-on', visible);
    this.dot()?.nativeElement.classList.toggle('is-on', visible);
  }
}
