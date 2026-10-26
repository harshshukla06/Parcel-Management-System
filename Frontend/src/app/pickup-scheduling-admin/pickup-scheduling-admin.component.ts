import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-pickup-scheduling-admin',
  templateUrl: './pickup-scheduling-admin.component.html',
  styleUrls: ['./pickup-scheduling-admin.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  providers: [DatePipe]
})
export class PickupSchedulingAdminComponent {
  bookingIdInput: string = '';
  bookingDetails: any = null;
  errorMsg: string = '';
  pickupInput: string = '';
  dropoffInput: string = '';
  minDropoff: string = '';
  updateSuccess: boolean = false;

  // Simulated backend store -- replace with HTTP in production!
  private mockBookingsDB = [
    {
      bookingId: 'B1001',
      fullName: 'Amit Rao',
      address: '12, Park Lane',
      recName: 'Sunil Desai',
      recAddress: '45, Market Street, Pune',
      bookingDate: new Date(),
      status: 'Booked',
      pickupTime: null,
      dropoffTime: null
    }
    // ...add more records as needed
  ];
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
  onTrack() {
    this.errorMsg = '';
    this.updateSuccess = false;
    this.bookingDetails = null;
    this.pickupInput = '';
    this.dropoffInput = '';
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
    const url = `${this.backendBase}/api/officer/pickup-drop/details?bookingId=${encodeURIComponent(id)}`;
    this.http.get<any>(url).subscribe({
      next: (res) => {
        this.bookingDetails = res;
        // populate inputs with ISO-local datetime string compatible with datetime-local
        this.pickupInput = res?.pickupTime ? this.toDatetimeLocal(res.pickupTime) : '';
        this.dropoffInput = res?.dropoffTime ? this.toDatetimeLocal(res.dropoffTime) : '';
        // update min dropoff allowed based on pickup
        this.updateMinDropoff();
        this.errorMsg = '';
      },
      error: (err) => {
        console.error('Fetch pickup details failed', err);
        this.errorMsg = err?.error?.message || err?.message || 'Failed to fetch booking.';
      }
    });
  }

  onUpdate() {
    if (!this.bookingDetails) return;
    // Only allow updates according to booking status
    const status = (this.bookingDetails.parcelStatus || this.bookingDetails.status || '').toString().toLowerCase();
    if (status === 'delivered' || status === 'cancelled') {
      this.errorMsg = 'This booking is Delivered or Cancelled — times cannot be changed.';
      this.updateSuccess = false;
      return;
    }

    // Only dropoff can be changed when status is In Transit
    const isInTransit = status === 'in transit' || status === 'intransit' || status === 'in_transit';
    if (!isInTransit) {
      this.errorMsg = 'Only bookings with status "In Transit" can be adjusted.';
      this.updateSuccess = false;
      return;
    }

    if (!this.dropoffInput) {
      this.errorMsg = 'Drop-off time is required!';
      return;
    }

    // validation: dropoff must be at least 24 hours after pickup OR at least the next calendar date
    const p = new Date(this.pickupInput || this.bookingDetails.pickupTime || this.bookingDetails.pickup);
    const d = new Date(this.dropoffInput);
    if (!this.isValidDate(p) || !this.isValidDate(d)) {
      this.errorMsg = 'Invalid pickup or drop-off time format.';
      return;
    }
    const diff = d.getTime() - p.getTime();
    const minMs = 24 * 60 * 60 * 1000; // 1 day in ms
    const pad = (n: number) => n.toString().padStart(2, '0');
    const pickupYMD = `${p.getFullYear()}-${pad(p.getMonth() + 1)}-${pad(p.getDate())}`;
    const dropYMD = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const meets24h = diff >= minMs;
    const meetsNextDate = dropYMD > pickupYMD;
    if (!(meets24h || meetsNextDate)) {
      this.errorMsg = 'Drop-off must be at least 24 hours after pickup or on a later date.';
      this.updateSuccess = false;
      return;
    }
    const payload = {
      bookingId: this.bookingDetails.bookingId || this.bookingIdInput.trim(),
      newPickupTime: this.pickupInput,
      newDropoffTime: this.dropoffInput
    };
    // NOTE: backend endpoint uses 'pickup-drop' (correct spelling)
    const url = `${this.backendBase}/api/officer/pickup-drop/update`;
    this.http.put(url, payload, { responseType: 'text' as 'json' }).subscribe({
      next: (res: any) => {
        const text = (typeof res === 'string') ? res : (res && (res.text || res.message)) || JSON.stringify(res);
        this.updateSuccess = true;
        this.errorMsg = '';
        // reflect locally
        if (this.bookingDetails) {
          // only update dropoff locally (we don't allow pickup change here)
          // preserve pickupTime as-is
          this.bookingDetails.dropoffTime = this.dropoffInput;
        }
        console.info('Update response:', text);
      },
      error: (err) => {
        console.error('Update pickup/drop failed', err);
        const status = err?.status;
        let backendMsg: any = err?.error || err?.message || 'Unknown error';
        let msgText = '';
        if (typeof backendMsg === 'string') msgText = backendMsg;
        else if (backendMsg && backendMsg.message) msgText = backendMsg.message;
        else msgText = JSON.stringify(backendMsg);
        this.errorMsg = `Failed to update timings (${status}): ${msgText}`;
        this.updateSuccess = false;
      }
    });
  }

  // Utility to check if a value is parseable to a Date
  isValidDate(value: any): boolean {
    if (!value) return false;
    // If it's already a Date
    if (value instanceof Date && !isNaN(value.getTime())) return true;
    // If it's a numeric timestamp or ISO string, Date.parse should work
    const parsed = Date.parse(value);
    return !isNaN(parsed);
  }

  private toDatetimeLocal(s: string): string {
    // Accept ISO string and convert to `yyyy-MM-ddTHH:mm` which suits datetime-local
    try {
      const d = new Date(s);
      const pad = (n: number) => n.toString().padStart(2, '0');
      const y = d.getFullYear();
      const m = pad(d.getMonth() + 1);
      const day = pad(d.getDate());
      const hh = pad(d.getHours());
      const mm = pad(d.getMinutes());
      return `${y}-${m}-${day}T${hh}:${mm}`;
    } catch (e) { return '' }
  }

  // Called when pickup input changes to update the minimum allowed dropoff
  updateMinDropoff() {
    if (!this.pickupInput) {
      this.minDropoff = '';
      return;
    }
    try {
      const p = new Date(this.pickupInput);
      // add one day
      p.setDate(p.getDate() + 1);
      const pad = (n: number) => n.toString().padStart(2, '0');
      const y = p.getFullYear();
      const m = pad(p.getMonth() + 1);
      const day = pad(p.getDate());
      const hh = pad(p.getHours());
      const mm = pad(p.getMinutes());
      this.minDropoff = `${y}-${m}-${day}T${hh}:${mm}`;
    } catch (e) {
      this.minDropoff = '';
    }
  }

  // Return normalized status string (lowercase)
  private bookingStatus(): string {
    if (!this.bookingDetails) return '';
    const s = (this.bookingDetails.parcelStatus || this.bookingDetails.status || '').toString();
    return s.trim().toLowerCase();
  }

  // True when booking is delivered or cancelled (no edits allowed)
  isReadOnly(): boolean {
    const s = this.bookingStatus();
    return s === 'delivered' || s === 'cancelled';
  }

  // True when only dropoff can be edited (status In Transit)
  canEditDropoff(): boolean {
    const s = this.bookingStatus();
    return s === 'in transit' || s === 'intransit' || s === 'in_transit';
  }
}
