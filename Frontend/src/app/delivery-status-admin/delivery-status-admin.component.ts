import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-delivery-status-admin',
  templateUrl: './delivery-status-admin.component.html',
  styleUrls: ['./delivery-status-admin.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  providers: [DatePipe]
})
export class DeliveryStatusAdminComponent {
  bookingIdInput: string = '';
  bookingDetails: any = null;
  errorMsg: string = '';
  newStatus: string = '';
  updateSuccess: boolean = false;

  statusOptions = ['New', 'Scheduled', 'PickedUp', 'Assigned', 'Booked', 'In Transit', 'Delivered', 'Cancelled'];

  // backend base URL
  private backendBase = 'http://localhost:8081';

  constructor(private datePipe: DatePipe, private router: Router, private http: HttpClient) {}
  navigateTo(path: string) {
      if (path === 'home') {
        const isAdmin = (typeof window !== 'undefined') ? localStorage.getItem('isadmin') : null;
        if (isAdmin === 'true') this.router.navigate(['/home-admin']);
        else this.router.navigate(['/home']);
        return;
      }
      if (path === 'logout') {
        if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
          localStorage.clear();
        }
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

  onFetch() {
    this.errorMsg = '';
    this.updateSuccess = false;
    this.bookingDetails = null;
    const id = this.bookingIdInput.trim();
    if (!id) {
      this.errorMsg = 'Please provide a booking ID.';
      return;
    }
    // Require Booking ID to start with 'Bk' (case-insensitive)
    if (!/^[Bb][Kk].*/.test(id)) {
      this.errorMsg = "Please enter a valid booking ID starting with 'Bk'.";
      return;
    }
    const url = `${this.backendBase}/api/officer/delivery/${encodeURIComponent(id)}`;
    this.http.get<any>(url).subscribe({
      next: (res) => {
        // backend returns a detailed object; map it directly
        this.bookingDetails = res;
        // parcelStatus field contains current status
        this.newStatus = res?.parcelStatus || '';
        this.errorMsg = '';
      },
      error: (err) => {
        this.bookingDetails = null;
        this.errorMsg = err?.error?.message || err?.message || 'Failed to fetch booking.';
      }
    });
  }

  onUpdateStatus() {
    if (!this.bookingDetails) return;
    this.updateSuccess = false;
    this.errorMsg = '';
    const id = this.bookingDetails.bookingId || this.bookingIdInput.trim();
    if (!id) {
      this.errorMsg = 'Booking ID missing.';
      return;
    }
    // Normalize status to backend-expected canonical value
    const normalizedStatus = this.normalizeStatus(this.newStatus);
    // Compose request body
    const body = { status: normalizedStatus };
    const url = `${this.backendBase}/api/officer/delivery/${encodeURIComponent(id)}/status`;
      // Expect plain text from backend (some endpoints return plain text, not JSON)
      this.http.put(url, body, { responseType: 'text' as 'json' }).subscribe({
        next: (res: any) => {
          // res will be a string when responseType is 'text'
          const text = (typeof res === 'string') ? res : (res && (res.text || res.message)) || JSON.stringify(res);
          this.updateSuccess = true;
          this.errorMsg = '';
          if (this.bookingDetails) this.bookingDetails.parcelStatus = normalizedStatus;
          console.info('Status update response:', text);
        },
        error: (err) => {
          console.error('Status update error', err);
          const statusCode = err?.status;
          // If server returned text but client tried to parse JSON, HttpClient surfaces parse errors with status 200.
          // Those should be treated as success; but since we've switched to responseType 'text', this path is for real errors.
          let backendMsg: any = err?.error || err?.message || 'Unknown error';
          let msgText = '';
          if (typeof backendMsg === 'string') msgText = backendMsg;
          else if (backendMsg && backendMsg.message) msgText = backendMsg.message;
          else msgText = JSON.stringify(backendMsg);
          this.errorMsg = `Failed to update status (${statusCode}): ${msgText}`;
          this.updateSuccess = false;
        }
      });
  }

  // Normalize various user-facing status inputs to the backend's canonical values
  private normalizeStatus(s: string): string {
    if (!s) return s;
    const map: Record<string,string> = {
      'new': 'New',
      'scheduled': 'Scheduled',
      'pickedup': 'PickedUp',
      'picked up': 'PickedUp',
      'assigned': 'Assigned',
      'booked': 'Booked',
      'in transit': 'In Transit',
      'intransit': 'In Transit',
      'delivered': 'Delivered',
      'cancelled': 'Cancelled',
      'cancel': 'Cancelled'
    };
    const key = s.toString().trim().toLowerCase();
    return map[key] || s;
  }

  // Simulated payment confirmation check
  private isPaymentConfirmed(bookingId: string): boolean {
    // Replace with real payment status check
    // Here we assume only bookingId 'B1001' has payment confirmed for demo
    return bookingId === 'B1001';
  }
}
