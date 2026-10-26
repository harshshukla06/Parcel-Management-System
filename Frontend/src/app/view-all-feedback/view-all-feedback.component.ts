import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

interface OfficerFeedbackResponse {
  orderId: string;
  feedbackDescription: string;
  rating: number;
  dateTime: string;
  bookingId: string | null;
}

@Component({
  selector: 'app-admin-feedbacks',
  templateUrl: './view-all-feedback.component.html',
  styleUrls: ['./view-all-feedback.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})

export class AdminFeedbacksComponent implements OnInit {
  feedbackList: OfficerFeedbackResponse[] = [];
  loading = false;
  error: string | null = null;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadAllFeedbacks();
  }
  
navigateTo(path: string) {
    if (path === 'logout') {
      this.router.navigate(['/landing']);
    } else if (path === 'booking-service-admin') {
      this.router.navigate(['/booking-admin']);
    } else if (path === 'all-bookings') {
      this.router.navigate(['/all-bookings-admin']);
    } else if (path === 'home-admin') {
      this.router.navigate(['/home-admin']);
    } else if (path === 'view-all-feedback') {
      this.router.navigate(['/view-all-feedback']);
    } else {
      this.router.navigate([path]);
    }
  }
  loadAllFeedbacks() {
    this.loading = true;
    this.http.get<OfficerFeedbackResponse[]>('http://localhost:8081/officer/feedback/all').subscribe({
      next: (res) => {
        console.log('Feedback API response:', res);
        this.feedbackList = res || [];
        this.loading = false;
        this.error = null;
        console.log('Feedback list:', this.feedbackList);
      },
      error: (err) => {
        console.error('Feedback API error:', err);
        this.error = 'Failed to load feedbacks.';
        this.feedbackList = [];
        this.loading = false;
      }
    });
  }
}