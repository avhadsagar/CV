import { Component, computed, signal } from '@angular/core';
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

  readonly categories: ProjectFilter[] = ['All', 'Angular', 'React / Next.js', 'Full-Stack'];
  readonly selectedCategory = signal<ProjectFilter>('All');

  readonly filteredProjects = computed(() => {
    const active = this.selectedCategory();
    if (active === 'All') {
      return this.profile.projects;
    }
    return this.profile.projects.filter((project) => project.category === active);
  });

  selectCategory(category: ProjectFilter): void {
    this.selectedCategory.set(category);
  }

  isFeaturedLayout(project: ProjectItem): boolean {
    return this.selectedCategory() === 'All' && !!project.featured && this.filteredProjects().length % 2 === 1;
  }
}
