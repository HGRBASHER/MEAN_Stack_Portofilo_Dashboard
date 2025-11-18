import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { HomeService } from '../../core/services/home.service';
import { Ihome } from '../../core/models/home.models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  homeData: Ihome | null = null;
  loading: boolean = true;
  error: string = '';

  constructor(private homeService: HomeService) { }

  ngOnInit(): void {
    this.loadHomeData();
  }

  loadHomeData(): void {
    this.loading = true;
    this.error = '';

    this.homeService.getHome().subscribe({
      next: (data: Ihome[]) => {
        if (data && data.length > 0 && this.isValidHomeData(data[0])) {
          this.homeData = data[0];
        } else {
          this.homeData = null;
        }
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load home data. Please try again later.';
        this.loading = false;
        this.homeData = null;
        console.error('Error loading home data:', error);
      }
    });
  }

 private isValidHomeData(data: any): boolean {
    return data &&
          typeof data.name === 'string' &&
          typeof data.desc === 'string';
  }

  getImageUrl(filename: string): string {
    if (filename?.includes('http')) {
      return filename;
    }
    if (!filename) {
      return '';
    }
    return `http://localhost:3000/uploads/${filename}`;
  }
  handleImageError(event: any): void {
  console.warn('Image failed to load, using default image');
  event.target.src = '';}
}
