import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { HttpClient } from '@angular/common/http';
import { ProjectService } from '../../core/services/project.service';
@Component({
  selector: 'app-dashboard-projects',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects implements OnInit {
  loading: boolean = false;
  currentId: string = '';

  constructor(private _projectService: ProjectService, private http: HttpClient) { }

  myForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    desc: new FormControl(''),
    projects: new FormArray([])
  })

  get projectsArray(): FormArray {
    return this.myForm.get('projects') as FormArray;
  }

  ngOnInit() {
    this.loadProjects();
  }

  addProject() {
    const projectGroup = new FormGroup({
      catog: new FormControl(''),
      projname: new FormControl('')

    });
    this.projectsArray.push(projectGroup);
  }

  removeProject(index: number) {
    this.projectsArray.removeAt(index);
  }



  loadProjects() {
    this.loading = true;
    this._projectService.getProjects().subscribe({
      next: (projectsData) => {
        if (projectsData && projectsData.length > 0) {
          const data = projectsData[projectsData.length - 1];
          this.currentId = data.id;

          this.myForm.patchValue({
            name: data.name,
            desc: data.desc
          });

          this.projectsArray.clear();
          data.projects.forEach((project: any) => {
            this.projectsArray.push(new FormGroup({
              catog: new FormControl(project.catog),
              projname: new FormControl(project.projname)

            }));
          });
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading projects:', error);
        this.loading = false;
      }
    });
  }

  onSubmit() {
    if (this.myForm.invalid) return;

    const data = {
      name: this.myForm.value.name,
      desc: this.myForm.value.desc,
      projects: this.myForm.value.projects
    };

    console.log('Sending data:', data);

    this.loading = true;

    if (this.currentId) {
      this._projectService.updateProject(this.currentId, data).subscribe({
        next: (res) => {
          console.log("Projects updated:", res);
          this.loading = false;
        },
        error: (error) => {
          console.error("Error updating projects:", error);
          this.loading = false;
        }
      });
    } else {
      this._projectService.addProject(data).subscribe({
        next: (res) => {
          console.log("Projects created:", res);
          this.currentId = res.id;
          this.loading = false;
        },
        error: (error) => {
          console.error("Error creating projects:", error);
          this.loading = false;
        }
      });
    }
  }
}
