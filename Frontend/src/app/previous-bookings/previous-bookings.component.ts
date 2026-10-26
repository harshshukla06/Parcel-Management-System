import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { NavbarComponent } from '../shared/navbar/navbar.component';

@Component({
  selector: 'app-previous-bookings',
  providers: [DatePipe],
  templateUrl: './previous-bookings.component.html',
  styleUrls: ['./previous-bookings.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent]
})
export class PreviousBookingsComponent implements OnInit {
  showProfileMenu: boolean = false;
  customerInitial: string = 'A';
  allBookings: any[] = [];
  paginatedBookings: any[] = [];
  pageIndex: number = 0;
  pageSize: number = 10;
  totalPages: number = 1;
  filter = {
    bookingId: '',
    bookingDate: '',
    status: ''
  };

  customerId: string = '';
  error: string | undefined;

  constructor(
    private datePipe: DatePipe, 
    private router: Router, 
    private http: HttpClient
  ) {
    // Ideally, set this.customerId from login/session/localStorage
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      this.customerId = localStorage.getItem('customerId') || '';
    } else {
      this.customerId = '';
    }
  }

  ngOnInit() {
    // Set profile initial from stored customer name
    try {
      const name = (typeof window !== 'undefined' && window.localStorage) ? localStorage.getItem('customerName') || '' : '';
      if (name && name.length > 0) this.customerInitial = name.charAt(0).toUpperCase();
    } catch (e) {}
    this.fetchBookings();
  }
navigateTo(path: string) {
    this.showProfileMenu = false; 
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
onApplyFilter() {
  const { bookingId, bookingDate, status } = this.filter;
  if (bookingId || bookingDate || status) {
    this.pageIndex = 0;
    this.fetchBookings();
  } else {
    this.error = 'Enter at least one filter value.';
    this.allBookings = [];
    this.paginatedBookings = [];
    this.totalPages = 1;
  }
}

  onResetFilters() {
    this.filter = { bookingId: '', bookingDate: '', status: '' };
    this.pageIndex = 0;
    this.fetchBookings();
  }

  fetchBookings() {
    let params = new HttpParams();
    if (this.filter.bookingId) {
      params = params.set('bookingId', this.filter.bookingId);
    }
    if (this.filter.bookingDate) {
      params = params.set('bookingDate', this.filter.bookingDate);
    }
    if (this.filter.status) {
      params = params.set('status', this.filter.status);
    }

    if (!this.customerId) {
      this.allBookings = [];
      this.paginatedBookings = [];
      this.totalPages = 1;
      return;
    }

    this.http.get<any[]>(`http://localhost:8081/api/previous-bookings/${this.customerId}`, { params })
      .subscribe({
        next: (data) => {
          this.allBookings = data;
          this.applyPagination();
        },
        error: (err) => {
          console.error('Failed to fetch previous bookings', err);
          this.allBookings = [];
          this.applyPagination();
        }
      });
  }

  applyPagination() {
    this.totalPages = Math.max(1, Math.ceil(this.allBookings.length / this.pageSize));
    this.paginatedBookings = this.allBookings.slice(
      this.pageIndex * this.pageSize,
      (this.pageIndex + 1) * this.pageSize
    );
  }

  prevPage() {
    if (this.pageIndex > 0) {
      this.pageIndex--;
      this.applyPagination();
    }
  }

  nextPage() {
    if ((this.pageIndex + 1) < this.totalPages) {
      this.pageIndex++;
      this.applyPagination();
    }
  }

  exportToXLS() {
    alert("Excel export goes here.");
  }

  exportToPDF() {
    alert("PDF export goes here.");
  }

  // Helpers for new features
  isDelivered(status: string | undefined): boolean {
    if (!status) return false;
    return status.toString().toLowerCase().includes('delivered');
  }

  isPaymentPending(status: string | undefined): boolean {
    if (!status) return false;
    const s = status.toString().toLowerCase();
    return s.includes('payment') && s.includes('pending') || s.includes('pending payment') || s === 'payment pending';
  }

  goToFeedback(booking: any) {
    // navigate to feedback page and pass booking details in router state to pre-fill the form
    this.router.navigate(['/feedback-c'], { state: { booking } });
  }

  goToPayment(booking: any) {
    // navigate to payment page and pass booking details so user can pay for this booking
    const paymentState = {
      bookingId: booking.bookingId,
      amount: booking.amount,
      customerId: booking.customerId,
      receiverName: booking.recName,
      receiverAddress: booking.recAddress
    };
    this.router.navigate(['/payment'], { state: paymentState });
  }

  cancelBooking(booking: any) {
    if (!booking || !booking.bookingId) return;
    if (!confirm(`Are you sure you want to cancel booking ${booking.bookingId}?`)) return;
    const url = `http://localhost:8081/api/bookings/cancel/${booking.bookingId}`;
    // backend expects PUT to cancel; returns plain text like 'Booking cancelled successfully. Booking ID: Bk891421'
    this.http.put(url, null, { responseType: 'text' as 'json' }).subscribe({
      next: (res: any) => {
        alert(res || 'Booking cancelled');
        // refresh list
        this.fetchBookings();
      },
      error: (err: any) => {
        console.error('Cancel failed', err);
        alert('Failed to cancel booking: ' + (err?.error || err?.message || 'Unknown error'));
      }
    });
  }
}
