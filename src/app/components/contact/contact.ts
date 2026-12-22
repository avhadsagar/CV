import { isPlatformBrowser } from '@angular/common';
import { Component, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { PROFILE } from '../../data/profile.data';
import { SectionHeading } from '../section-heading/section-heading';
import { RevealDirective } from '../../directives/reveal.directive';

type CopyField = 'email' | 'phone' | null;
type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, SectionHeading, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnDestroy {
  readonly profile = PROFILE;
  private readonly platformId = inject(PLATFORM_ID);

  name = '';
  email = '';
  subject = '';
  message = '';

  readonly copiedField = signal<CopyField>(null);
  readonly submitState = signal<SubmitState>('idle');
  readonly submitFeedback = signal('');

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

  buildMailtoHref(): string {
    const subject = encodeURIComponent(this.subject || `Portfolio inquiry from ${this.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Sagar,\n\n${this.message}\n\nBest regards,\n${this.name}\n${this.email}`,
    );
    return `mailto:${this.profile.contact.email}?subject=${subject}&body=${body}`;
  }

  async onSubmit(form: NgForm): Promise<void> {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.submitState.set('submitting');
    this.submitFeedback.set('');

    const payload = new URLSearchParams({
      'form-name': 'contact',
      name: this.name.trim(),
      email: this.email.trim(),
      subject: this.subject.trim(),
      message: this.message.trim(),
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      this.submitState.set('success');
      this.submitFeedback.set('Thank you! Your message has been sent successfully.');
      form.resetForm();
    } catch {
      this.submitState.set('error');
      this.submitFeedback.set(
        'Could not send automatically right now. Please use the email button below to send your message directly.',
      );
    }
  }
}
