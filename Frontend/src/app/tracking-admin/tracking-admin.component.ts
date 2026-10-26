import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-tracking',
  templateUrl: './tracking-admin.component.html',
  styleUrls: ['./tracking-admin.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]   // <<-- Add both here!
})
export class TrackingAdminComponent implements OnInit {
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
    if (path === 'home') {
      const isAdmin = (typeof window !== 'undefined') ? localStorage.getItem('isadmin') : null;
      if (isAdmin === 'true') this.router.navigate(['/home-admin']);
      else this.router.navigate(['/home']);
      return;
    }
    if (path === 'logout') {
      if (typeof window !== 'undefined' && window.localStorage) localStorage.clear();
      this.router.navigate(['/']);
    } else if (path === 'booking-service-admin') {
      this.router.navigate(['/booking-admin']);
    } else if (path === 'all-bookings') {
      this.router.navigate(['/all-bookings-admin']);
      } else if (path === 'view-all-feedback') {
        this.router.navigate(['/view-all-feedback']);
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
    // Call officer tracking endpoint using path parameter (matches backend)
    const reqUrl = `http://localhost:8081/api/officer/tracking/${encodeURIComponent(this.bookingIdInput)}`;
    this.http.get<any>(reqUrl)
      .subscribe({
        next: (res) => {
          // API may return a single object or an array — normalize to single object
          if (!res) {
            this.errorMsg = 'Booking not found or incorrect ID.';
          } else if (Array.isArray(res)) {
            const found = res.find((r: any) => r.bookingId === this.bookingIdInput) || res[0];
            if (found) this.bookingDetails = found;
            else this.errorMsg = 'Booking not found.';
          } else if (res.bookingId) {
            this.bookingDetails = res;
          } else {
            // If the payload uses different key names, try to accept it anyway
            this.bookingDetails = res;
          }
          this.loading = false;
        },
        error: (err) => {
          this.errorMsg = 'No bookings found for this ID';
          this.loading = false;
        }
      });
  }
}
