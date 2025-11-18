import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { HttpClient } from '@angular/common/http';
import { AboutService } from '../../core/services/about.service';
@Component({
  selector: 'app-dashboard-about',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutComponent implements OnInit {
  currentId: string = '';
  loading: boolean = false;

  constructor(private _aboutService: AboutService) { }

  myForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    desc: new FormControl(''),
    facebook: new FormControl(''),
    github: new FormControl(''),
    linkedin: new FormControl(''),
    imgURL: new FormControl(null),
  })

  ngOnInit() {
    this.loadAboutData();
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.myForm.patchValue({
        imgURL: file
      });
    }
  }

  loadAboutData() {
    this.loading = true;
    this._aboutService.getAbout().subscribe({
      next: (aboutData) => {
        if (aboutData && aboutData.length > 0) {
          const data = aboutData[aboutData.length - 1];
          this.currentId = data.id;
          this.myForm.patchValue({
            name: data.name,
            desc: data.desc,
            facebook: data.facebook,
            github: data.github,
            linkedin: data.linkedin
          });
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading about data:', error);
        this.loading = false;
      }
    });
  }

 onSubmit() {
  if (this.myForm.invalid) return;

  const formData = new FormData();
  formData.append('name', this.myForm.value.name);
  formData.append('desc', this.myForm.value.desc);
  formData.append('facebook', this.myForm.value.facebook || '');
  formData.append('github', this.myForm.value.github || '');
  formData.append('linkedin', this.myForm.value.linkedin || '');

  if (this.myForm.value.imgURL) {
    formData.append('img', this.myForm.value.imgURL);
  }

    this.loading = true;

    if (this.currentId) {
      this._aboutService.updateAbout(this.currentId, formData).subscribe({
        next: (res) => {
          console.log("Updated successfully:", res);
          this.loading = false;
          this.loadAboutData();
        },
        error: (error) => {
          console.error("Error updating:", error);
          this.loading = false;
        }
      });
    } else {
      this._aboutService.addAbout(formData).subscribe({
        next: (res) => {
          console.log("Created successfully:", res);
          this.currentId = res.id;
          this.loading = false;
          this.loadAboutData();
        },
        error: (error) => {
          console.error("Error creating:", error);
          this.loading = false;
        }
      });
    }
  }
}
