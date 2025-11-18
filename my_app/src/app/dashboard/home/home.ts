import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeService } from '../../core/services/home.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HeroComponent implements OnInit {
  currentId: string = '';
  loading: boolean = false;

  constructor(private _homeService: HomeService) { }

  myForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    desc: new FormControl(''),
    projCount: new FormControl(''),
    coretools: new FormControl(''),
    focusedTeam: new FormControl(''),
    imgURL: new FormControl(null),
  })

  ngOnInit() {
    this.loadHomeData();
  }

  onFileChang(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.myForm.patchValue({
        imgURL: file
      });
    }
  }

  loadHomeData() {
    this.loading = true;
    this._homeService.getHome().subscribe({
      next: (homeData) => {
        if (homeData && homeData.length > 0) {
          const data = homeData[0];
          this.currentId = data._id;
          this.myForm.patchValue({
            name: data.name,
            desc: data.desc,
            projCount: data.projCount,
            coretools: data.coretools,
            focusedTeam: data.focusedTeam
          });
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading home data:', error);
        this.loading = false;
      }
    });
  }

  onSubmit() {
    if (this.myForm.invalid) return;

    const formData = new FormData();
    formData.append('name', this.myForm.value.name);
    formData.append('desc', this.myForm.value.desc);
    formData.append('projCount', this.myForm.value.projCount);
    formData.append('coretools', this.myForm.value.coretools);
    formData.append('focusedTeam', this.myForm.value.focusedTeam);

    if (this.myForm.value.imgURL) {
      formData.append('img', this.myForm.value.imgURL);
    }

    this.loading = true;

    if (this.currentId) {
      this._homeService.updateHome(this.currentId, formData).subscribe({
        next: (res) => {
          console.log("Updated successfully:", res);
          this.loading = false;
        },
        error: (error) => {
          console.error("Error updating:", error);
          this.loading = false;
        }
      });
    } else {
      this._homeService.addHome(formData).subscribe({
        next: (res) => {
          console.log("Created successfully:", res);
          this.currentId = res._id;
          this.loading = false;
        },
        error: (error) => {
          console.error("Error creating:", error);
          this.loading = false;
        }
      });
    }
  }
}
