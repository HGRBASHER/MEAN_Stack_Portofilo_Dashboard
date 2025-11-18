import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../core/services/project.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  projectsData: any = null;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private projectService: ProjectService) { }

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.loading = true;
    this.errorMessage = '';

    this.projectService.getProjects().subscribe({
      next: (projectsData) => {
        console.log('Projects Data:', projectsData);
        if (projectsData && projectsData.length > 0) {
          this.projectsData = projectsData[projectsData.length - 1];
          console.log('Projects loaded successfully');
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading projects:', error);
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }
}
