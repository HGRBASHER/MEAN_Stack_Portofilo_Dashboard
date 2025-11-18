import { Component ,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { FooterService } from '../../../core/services/footer.service';

@Component({
  selector: 'app-footer',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {
  currentId: string = '';
  loading: boolean = false;

  constructor(private footerService: FooterService) { }

  ngOnInit() {
    this.loadFooterData();
  }

  myForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    desc: new FormControl(''),
  });

  loadFooterData() {
    this.loading = true;
    this.footerService.getFirstFooter().subscribe({
      next: (footer) => {
        if (footer) {
          this.currentId = footer.id;
          this.myForm.patchValue({
            name: footer.name,
            desc: footer.desc
          });
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading footer:', error);
        this.loading = false;
      }
    });
  }

  onSubmit() {
    if (this.myForm.invalid) {
      return;
    }

    const data = {
      name: this.myForm.value.name,
      desc: this.myForm.value.desc
    };

    this.loading = true;

    if (!this.currentId) {

      this.footerService.addFooter(data).subscribe({
        next: (res) => {
          console.log("Added:", res);
          this.currentId = res.id;
          this.loading = false;
        },
        error: (error) => {
          console.error("Error adding:", error);
          this.loading = false;
        }
      });
    } else {

      this.footerService.updateFooter(this.currentId, data).subscribe({
        next: (res) => {
          console.log("Updated:", res);
          this.loading = false;
        },
        error: (error) => {
          console.error("Error updating:", error);
          this.loading = false;
        }
      });
    }
  }
}
