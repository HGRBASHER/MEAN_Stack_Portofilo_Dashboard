import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Ifooter } from '../../../core/models/footer.models';
import { FooterService } from '../../../core/services/footer.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer implements OnInit {

  footerData: Ifooter | null = null;
  loading: boolean = true;
  error: string = '';

  constructor(private footerService: FooterService) {}

  ngOnInit(): void {
    this.loadFooter();
  }

  loadFooter() {
    this.loading = true;
    this.error = '';

    this.footerService.getAllFooters().subscribe({
      next: (data: Ifooter[]) => {
        if (data && data.length > 0) {
          this.footerData = data[data.length-1];
        } else {
          this.footerData = null;
        }
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load footer data';
        this.loading = false;
        console.error('Error loading footer:', error);
      }
    });
  }
}
