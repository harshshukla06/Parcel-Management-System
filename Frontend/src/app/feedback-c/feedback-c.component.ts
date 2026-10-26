import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback-c.component.html',
  styleUrls: ['./feedback-c.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class FeedbackComponent implements OnInit {
  userId = '';
  bookingId = '';

  loading = false;
  error = '';
  statusChecked = false;
  
  // Simulate booking status options: "delivered", "cancelled", or "pending"
  bookingStatus: 'delivered' | 'cancelled' | 'pending' | '' = '';

  thankYou = false;

  feedback = {
    serviceRating: '',
    suggestions: '',
    likedMost: ''
  };

  feedbackText = '';
  // redirect countdown (seconds)
  countdown = 0;
  private redirectTimerId: any = null;

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit() {
    // If navigation provided a booking in state, prefill bookingId and suggestion
    try {
      const st = (this.router.getCurrentNavigation && this.router.getCurrentNavigation()?.extras?.state) || (history && history.state ? history.state : null);
      const booking = st?.booking;
      if (booking) {
          this.bookingId = booking.bookingId || booking.bookingId;
          this.userId = booking.customerId || booking.customerId || '';
          this.feedbackText = `Feedback for booking ${booking.bookingId || ''} — receiver: ${booking.recName || ''}`;
          // If navigation came from 'Fill Feedback' button (delivered booking), show form immediately.
          const statusFromBooking = (booking.parcelStatus || booking.status || booking.bookingStatus || '').toString().toLowerCase();
          if (statusFromBooking) {
            if (statusFromBooking.includes('deliver')) {
              this.bookingStatus = 'delivered';
              this.statusChecked = true;
            } else if (statusFromBooking.includes('cancel')) {
              this.bookingStatus = 'cancelled';
              this.statusChecked = true;
            } else if (statusFromBooking.includes('pending')) {
              this.bookingStatus = 'pending';
              this.statusChecked = true;
            }
          } else {
            // If no status provided but navigation passed a booking (the button only appears for delivered bookings), assume delivered
            this.bookingStatus = 'delivered';
            this.statusChecked = true;
          }
      }
    } catch (e) {
      // ignore
    }
  }

  // Dummy simulate API call to get booking status
  checkStatus() {
    this.error = '';
    this.loading = true;
    this.statusChecked = false;
    this.thankYou = false;

    // Simulate async delay
    setTimeout(() => {
      // Simulate status based on last digit of bookingId for demo
      if (!this.bookingId) {
        this.error = 'Booking ID is required';
        this.loading = false;
        return;
      }
      
      const lastDigit = this.bookingId.slice(-1);
      
      if (lastDigit === '1' || lastDigit === '2') {
        this.bookingStatus = 'delivered';
      } else if (lastDigit === '3' || lastDigit === '4') {
        this.bookingStatus = 'cancelled';
      } else {
        this.bookingStatus = 'pending';
      }

      this.statusChecked = true;
      this.loading = false;
    }, 1500);
  }

  submitFeedback() {
    this.error = '';
    this.loading = true;
    // Build payload matching backend bean Customer_feedbackRequest
    const payload = {
      bookingId: this.bookingId,
      customerId: this.userId,
      rating: parseInt(String(this.feedback.serviceRating || '0')) || 0,
      feedbackDesc: `${this.feedback.suggestions || ''}\n${this.feedback.likedMost || ''}`.trim()
    };
    console.debug('Submitting feedback payload', payload);

    this.http.post('http://localhost:8081/api/feedback/add', payload, { responseType: 'text' }).subscribe({
      next: () => {
        this.thankYou = true;
        this.loading = false;
        this.startRedirectCountdown();
      },
      error: (err) => {
        console.error('Feedback submit error', err);
        const backendMsg = err?.error || err?.message || err;
        this.error = typeof backendMsg === 'string' ? backendMsg : JSON.stringify(backendMsg);
        this.loading = false;
      }
    });
  }

  submitCancelledFeedback() {
    this.error = '';
    this.loading = true;
    // For cancelled bookings, send feedbackDesc with the comment and rating 0
    const payload = {
      bookingId: this.bookingId,
      customerId: this.userId,
      rating: 0,
      feedbackDesc: this.feedbackText || ''
    };
    console.debug('Submitting cancelled-feedback payload', payload);

    this.http.post('http://localhost:8081/api/feedback/add', payload, { responseType: 'text' }).subscribe({
      next: () => {
        this.thankYou = true;
        this.loading = false;
        this.startRedirectCountdown();
      },
      error: (err) => {
        console.error('Cancelled feedback submit error', err);
        const backendMsg = err?.error || err?.message || err;
        this.error = typeof backendMsg === 'string' ? backendMsg : JSON.stringify(backendMsg);
        this.loading = false;
      }
    });
  }

  private startRedirectCountdown() {
    // Clear any existing timer
    if (this.redirectTimerId) {
      clearInterval(this.redirectTimerId);
      this.redirectTimerId = null;
    }
    this.countdown = 5;
    this.redirectTimerId = setInterval(() => {
      this.countdown -= 1;
      if (this.countdown <= 0) {
        clearInterval(this.redirectTimerId);
        this.redirectTimerId = null;
        this.navigateAfterFeedback();
      }
    }, 1000);
  }

  private navigateAfterFeedback() {
    try {
      const isAdmin = (typeof window !== 'undefined') ? localStorage.getItem('isadmin') : null;
      if (isAdmin === 'true') {
        this.router.navigate(['/home-admin']);
      } else if (isAdmin === 'false' || isAdmin === null) {
        // for regular users go to home
        this.router.navigate(['/home']);
      } else {
        this.router.navigate(['/home']);
      }
    } catch (e) {
      // Fallback to landing page
      this.router.navigate(['/']);
    }
  }

  ngOnDestroy(): void {
    if (this.redirectTimerId) {
      clearInterval(this.redirectTimerId);
      this.redirectTimerId = null;
    }
  }
}
