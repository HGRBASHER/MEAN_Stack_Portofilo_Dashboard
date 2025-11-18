import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutService } from '../../core/services/about.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  aboutData: any = null;
  loading: boolean = false;

  constructor(private aboutService: AboutService) { }

  ngOnInit() {
    this.loadAboutData();
  }

    loadAboutData() {
    this.loading = true;
    this.aboutService.getAbout().subscribe({
      next: (aboutData) => {
        console.log(' Profile Data:', aboutData);
        if (aboutData && aboutData.length > 0) {
          this.aboutData = aboutData[aboutData.length - 1];
          console.log(' Social Links:', {
            facebook: this.aboutData.facebook,
            github: this.aboutData.github,
            linkedin: this.aboutData.linkedin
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
}
