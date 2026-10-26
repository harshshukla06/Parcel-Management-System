import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../shared/navbar/navbar.component';

@Component({
  selector: 'app-tracking',
  templateUrl: './tracking.component.html',
  styleUrls: ['./tracking.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent]
})
export class TrackingComponent implements OnInit {
  bookingIdInput: string = '';
  bookingDetails: any = null;
  errorMsg: string = '';
  loading: boolean = false;
  showProfileMenu: boolean = false;
  customerInitial: string = 'A'; 

  constructor(private http: HttpClient, private router: Router) {}
  ngOnInit() {
    try {
      const name = (typeof window !== 'undefined' && window.localStorage) ? localStorage.getItem('customerName') || '' : '';
      if (name && name.length > 0) this.customerInitial = name.charAt(0).toUpperCase();
    } catch (e) {}
  }
navigateTo(path: string) {
    this.showProfileMenu = false; // close dropdown on navigation
    if (path === 'logout') {
      if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
        localStorage.clear();
      }
      this.router.navigate(['/']);
    } else if (path === 'home') {
      const isAdmin = (typeof window !== 'undefined') ? localStorage.getItem('isadmin') : null;
      if (isAdmin === 'true') this.router.navigate(['/home-admin']);
      else this.router.navigate(['/home']);
    } else if (path === 'account-details') {
      this.router.navigate(['/account-details']);
    } else if (path === 'my-profile') {
      this.router.navigate(['/profile']);
    } else if (path === 'booking-service') {
      this.router.navigate(['/booking']);
    } else if (path === 'previous-bookings') {
      this.router.navigate(['/previous-bookings']);
    } else {
      this.router.navigate([path]);
    }
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }
  onTrack() {
    this.errorMsg = '';
    this.bookingDetails = null;
    this.loading = true;
    this.http.get<any>(`http://localhost:8081/api/officer/delivery/${this.bookingIdInput}`)
      .subscribe({
        next: (res) => {
          if (res && res.bookingId) {
            this.bookingDetails = res;
          } else {
            this.errorMsg = 'Booking not found or incorrect ID.';
          }
          this.loading = false;
        },
        error: (err) => {
          this.errorMsg = 'Failed to fetch booking details. Please try again.';
          this.loading = false;
        }
      });
  }
}
