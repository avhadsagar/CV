import { isPlatformBrowser } from '@angular/common';
import { Component, HostListener, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { ProjectCategory, ProjectItem } from '../../models/profile.model';
import { SectionHeading } from '../section-heading/section-heading';

type ProjectFilter = 'All' | ProjectCategory;

@Component({
  selector: 'app-projects',
  imports: [SectionHeading],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly profile = PROFILE;
  private readonly platformId = inject(PLATFORM_ID);

  readonly categories: ProjectFilter[] = ['All', 'Angular', 'React / Next.js', 'Full-Stack'];
  readonly selectedCategory = signal<ProjectFilter>('All');
  readonly activeProject = signal<ProjectItem | null>(null);

  readonly filteredProjects = computed(() => {
    const active = this.selectedCategory();
    if (active === 'All') {
      return this.profile.projects;
    }
    return this.profile.projects.filter((project) => project.category === active);
  });

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.activeProject()) {
      this.closeProject();
    }
  }

  selectCategory(category: ProjectFilter): void {
    this.selectedCategory.set(category);
  }

  openProject(project: ProjectItem): void {
    this.activeProject.set(project);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }

  closeProject(): void {
    this.activeProject.set(null);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  isFeaturedLayout(project: ProjectItem): boolean {
    return this.selectedCategory() === 'All' && !!project.featured && this.filteredProjects().length % 2 === 1;
  }
}
