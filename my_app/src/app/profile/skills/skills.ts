import { Component, OnInit } from '@angular/core';
import { SkillsService } from '../../core/services/skills.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  skillsData: any = null;
  loading: boolean = false;

  constructor(private skillsService: SkillsService) { }

  ngOnInit() {
    this.loadSkills();
  }

  loadSkills() {
    this.loading = true;
    this.skillsService.getSkills().subscribe({
      next: (skillsData) => {
        console.log('🔍 Skills Data in Profile:', skillsData);
        if (skillsData && skillsData.length > 0) {
          this.skillsData = skillsData[skillsData.length - 1];
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading skills:', error);
        this.loading = false;
      }
    });
  }
}
