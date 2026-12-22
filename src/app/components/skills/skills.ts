import { Component, computed, signal } from '@angular/core';
import { PROFILE } from '../../data/profile.data';
import { SkillCategory } from '../../models/profile.model';
import { SectionHeading } from '../section-heading/section-heading';
import { RevealDirective } from '../../directives/reveal.directive';

type SkillFilter = 'All' | SkillCategory;

@Component({
  selector: 'app-skills',
  imports: [SectionHeading, RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  readonly profile = PROFILE;
  readonly categories: SkillFilter[] = ['All', 'Frontend', 'Backend & DB', 'AI & Prompt', 'Tools & Git'];
  readonly selectedCategory = signal<SkillFilter>('All');

  readonly filteredSkills = computed(() => {
    const active = this.selectedCategory();
    if (active === 'All') {
      return this.profile.skills;
    }
    return this.profile.skills.filter((skill) => skill.category === active);
  });

  selectCategory(category: SkillFilter): void {
    this.selectedCategory.set(category);
  }
}
