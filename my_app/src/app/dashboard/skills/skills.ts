import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule ,FormGroup, ReactiveFormsModule, FormArray, FormControl, Validators} from '@angular/forms';

import { HttpClient } from '@angular/common/http';
import { SkillsService } from '../../core/services/skills.service';

@Component({
  selector: 'app-dashboard-skills',
  standalone: true,
  imports: [CommonModule, FormsModule,ReactiveFormsModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class Skills implements OnInit {
  loading: boolean = false;
  currentId: string = '';

  constructor(private _skillsService: SkillsService) { }

  myForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    desc: new FormControl('', [Validators.required]),
    skills: new FormArray([])
  })

  get skillsArray(): FormArray {
    return this.myForm.get('skills') as FormArray;
  }

  ngOnInit() {
    this.loadSkills();
  }

  addSkill() {
    this.skillsArray.push(new FormControl(''));
  }
  removeSkill(index: number) {
    this.skillsArray.removeAt(index);
  }

  loadSkills() {
    this.loading = true;
    this._skillsService.getSkills().subscribe({
      next: (skillsData) => {
        if (skillsData && skillsData.length > 0) {
          const data = skillsData[skillsData.length - 1];
          this.currentId = data.id;

          this.myForm.patchValue({
            name: data.name,
            desc: data.desc
          });


          this.skillsArray.clear();
          data.skill.forEach((skill: string) => {
            this.skillsArray.push(new FormControl(skill));
          });
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading skills:', error);
        this.loading = false;
      }
    });
  }

  onSubmit() {
  if (!this.myForm.value.name || !this.myForm.value.desc) {
    alert('Please fill in both title and description');
    return;
  }

  const data = {
    name: this.myForm.value.name,
    desc: this.myForm.value.desc,
    skill: this.myForm.value.skills.filter((skill: string) => skill.trim() !== '')
  };

  console.log('📤 Sending data:', data);

  this.loading = true;


    if (this.currentId) {
      this._skillsService.updateSkill(this.currentId, data).subscribe({
        next: (res) => {
          console.log("Skills updated:", res);
          this.loading = false;
        },
        error: (error) => {
          console.error("Error updating skills:", error);
          this.loading = false;
        }
      });
    } else {
      this._skillsService.addSkill(data).subscribe({
        next: (res) => {
          console.log("Skills created:", res);
          this.currentId = res.id;
          this.loading = false;
        },
        error: (error) => {
          console.error("Error creating skills:", error);
          this.loading = false;
        }
      });
    }
  }
}
