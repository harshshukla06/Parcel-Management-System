import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NavbarComponent } from '../shared/navbar/navbar.component';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule, NavbarComponent],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  @Input() amount: number = 0;          // Should be set from previous page/go via router state
  @Input() bookingId: string = '';
  showProfileMenu = false;
  customerInitial = 'A';
  isAdmin: boolean = false;

  paymentData = {
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardholder: '',
    upiId: '',
    gpayNumber: '',
    paytmNumber: '',
    bhimUpi: '',
    bank: ''
  };

  errors: any = {};
  showConfirm = false;
  submitting = false;
  showResult = false;
  paymentResult: any = null;
  isAlreadyPaid: boolean = false;
  // Extra details fetched from backend
  bookingDate: string | null = null;
  senderContact: string | null = null;

  paymentOptions = [
    { value: 'card', label: 'Card', icon: 'assets/icons/creditcard.png' },
  ];

  selectedMethod = 'card';

  constructor(private router: Router, private http: HttpClient) {
    // Read values from router state if available, fallback to empty/defaults
    const nav = this.router.getCurrentNavigation();
    if (nav?.extras?.state) {
      const st = nav.extras.state;
      this.amount = typeof st['amount'] === 'number' ? st['amount'] : Number(st['amount']) || 0;
      this.bookingId = st['bookingId'] ?? '';
    }
  }

  ngOnInit() {
    // Optionally, pick bookingId and amount from localStorage if needed, only on client
    if (typeof window !== 'undefined' && window.localStorage) {
      if (!this.bookingId) {
        this.bookingId = localStorage.getItem('bookingId') || '';
      }
      if (!this.amount) {
        const val = localStorage.getItem('amount');
        this.amount = val ? Number(val) : 0;
      }
    }
    // Ensure profile circle shows first letter of customer name in uppercase
    try {
      const name = (typeof window !== 'undefined' && window.localStorage) ? localStorage.getItem('customerName') || '' : '';
      if (name && name.length > 0) this.customerInitial = name.charAt(0).toUpperCase();
    } catch (e) {}
    try {
      this.isAdmin = (typeof window !== 'undefined' && window.localStorage && localStorage.getItem('isadmin') === 'true');
    } catch (e) { this.isAdmin = false; }
  }

  ngAfterViewInit() {
    // After initial bindings, if we have a bookingId, check booking status
    if (this.bookingId) {
      this.checkBookingPaid(this.bookingId);
    }
  }

  private checkBookingPaid(bookingId: string) {
    // Call delivery/tracking endpoint to get full booking details; if Paid, set amount to 0
    this.http.get<any>(`http://localhost:8081/api/officer/delivery/${encodeURIComponent(bookingId)}`).subscribe({
      next: (resp) => {
        // backend returns Customer_Parcel_Booking (fields: parcelStatus, bookingDate, senderContact, etc.)
        console.debug('Booking details fetched for payment:', resp);
        const status = (resp?.parcelStatus || resp?.parcel_status || '').toString();
        if (status && status.toLowerCase() === 'paid') {
          this.isAlreadyPaid = true;
          this.amount = 0;
        }

        // populate bookingDate and senderContact in component for display
        this.bookingDate = resp?.bookingDate || resp?.dateOfBooking || resp?.booking_date || null;
        this.senderContact = resp?.senderContact || resp?.sender_contact || resp?.sender_contact_number || null;
      },
      error: (err) => {
        // Ignore — keep existing amount and allow user to proceed. Could log for debugging.
        console.debug('Unable to fetch booking details', err?.message || err);
      }
    });
    
  }

  // Navigation logic (unchanged)
  navigateTo(path: string) {
    this.showProfileMenu = false;
    if (path === 'logout') {
      if (typeof window !== 'undefined') {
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

  selectMethod(method: string) {
    this.selectedMethod = method;
    this.errors = {};
  }

  // Validate card fields only for card (must match your backend java validation logic)
  validate(): boolean {
    this.errors = {};
    // sanitize card number (allow spaces in input but remove them for validation)
    const rawCard = (this.paymentData.cardNumber || '').toString();
    const card = rawCard.replace(/\s+/g, '');
    // Luhn valid, 15 or 16 digits (most payment test cards are 16 digits, Amex 15)
    if (!/^\d{15,16}$/.test(card)) {
      this.errors.cardNumber = 'Card number must be 15 or 16 digits.';
    } else if (!this.luhnCheck(card)) {
      this.errors.cardNumber = 'Invalid card number (failed check).';
    }
    // MM/YY or MM/YYYY in the future
    if (!/^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/.test(this.paymentData.expiry)) {
      this.errors.expiry = 'Expiry must be MM/YY or MM/YYYY.';
    } else {
      const [month, yearRaw] = this.paymentData.expiry.split('/');
      const yy = yearRaw.length === 2 ? 2000 + parseInt(yearRaw, 10) : parseInt(yearRaw, 10);
      const mm = parseInt(month, 10);
      const now = new Date();
      const expiry = new Date(yy, mm - 1);
      if (expiry < new Date(now.getFullYear(), now.getMonth(), 1)) {
        this.errors.expiry = 'Card is expired.';
      }
    }
    // CVV 3 or 4 digits
    if (!/^\d{3,4}$/.test(this.paymentData.cvv)) {
      this.errors.cvv = 'CVV must be 3 or 4 digits.';
    }
    // Cardholder not empty and reasonably long
    if (!this.paymentData.cardholder || !this.paymentData.cardholder.trim()) {
      this.errors.cardholder = 'Cardholder name required.';
    } else {
      const rawName = this.paymentData.cardholder;
      const name = rawName.trim();
      // must be at least 2 chars
      if (name.length < 2) {
        this.errors.cardholder = 'Cardholder name must be at least 2 characters.';
      } else {
        // Only letters and single spaces allowed, must start and end with a letter, no consecutive spaces
        const onlyLettersAndSpaces = /^[A-Za-z ]+$/;
        const startsAndEndsWithLetter = /^[A-Za-z][A-Za-z ]*[A-Za-z]$/;
        const hasConsecutiveSpaces = /\s{2,}/;
        if (!onlyLettersAndSpaces.test(name)) {
          this.errors.cardholder = 'Cardholder name may contain only letters and spaces.';
        } else if (!startsAndEndsWithLetter.test(name)) {
          this.errors.cardholder = 'Cardholder must start and end with a letter.';
        } else if (hasConsecutiveSpaces.test(name)) {
          this.errors.cardholder = 'Cardholder name cannot contain consecutive spaces.';
        } else {
          // normalized name (trimmed) is acceptable — persist normalized value
          this.paymentData.cardholder = name;
        }
      }
    }
    // persist sanitized card number back so payload uses clean value
    this.paymentData.cardNumber = card;
    return Object.keys(this.errors).length === 0;
  }

  // Luhn algorithm for card number validation
  luhnCheck(cardNumber: string): boolean {
    let sum = 0;
    let shouldDouble = false;
    for (let i = cardNumber.length - 1; i >= 0; i--) {
      let digit = parseInt(cardNumber.charAt(i), 10);
      if (shouldDouble) {
        digit = digit * 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  }

  // Card payments only
  get paymentMethod(): string {
    // Your backend expects "ONLINE" string for enum
    return 'ONLINE';
  }

  submit() {
    if (this.selectedMethod === 'card' && this.validate()) {
      this.showConfirm = true;
    }
  }

  confirmPayment() {
    this.submitting = true;
    // Must send all required fields and match backend expectation
    const payload = {
      bookingId: this.bookingId,
      amount: +this.amount, // send as number
      method: this.paymentMethod,
      cardNumber: this.paymentData.cardNumber,
      expiry: this.paymentData.expiry,
      cvv: this.paymentData.cvv,
      cardholderName: this.paymentData.cardholder,
      initiatedBy: 'CUSTOMER'
    };
    // Mask CVV in logs for safety
    const debugPayload = { ...payload, cvv: payload.cvv ? '***' : '' };
    console.log('PAYLOAD (masked) BEING SENT FROM ANGULAR:', debugPayload);

    this.http.post<any>('http://localhost:8081/api/payments', payload).subscribe({
      next: (resp) => {
        this.paymentResult = {
          paymentId: resp.paymentId,
          transactionId: resp.transactionId,
          transactionDate: resp.transactionDate,
          transactionType: resp.transactionType,
          bookingId: resp.bookingId,
          amount: resp.transactionAmount,
          status: resp.transactionStatus,
          message: resp.message
        };
        this.showResult = true;
        this.showConfirm = false;
        this.submitting = false;
      },
      error: (err) => {
        // Map backend validation errors to form fields when possible
        this.errors = this.errors || {};
        if (err && err.error && typeof err.error === 'object') {
          // common patterns: { fieldErrors: [{field:'cardNumber', message:'...'}] } or { message: '...' }
          if (Array.isArray(err.error.fieldErrors)) {
            err.error.fieldErrors.forEach((fe: any) => {
              if (fe.field) this.errors[fe.field] = fe.message || fe.defaultMessage || JSON.stringify(fe);
            });
          } else if (err.error.errors) {
            // sometimes validation frameworks return { errors: { field: msg } }
            Object.keys(err.error.errors || {}).forEach(k => this.errors[k] = err.error.errors[k]);
          } else if (err.error.message) {
            this.errors.global = err.error.message;
          } else {
            this.errors.global = JSON.stringify(err.error);
          }
        } else {
          this.errors.global = err?.message || 'Payment failed. Please try again.';
        }
        this.showResult = false;
        this.showConfirm = false;
        this.submitting = false;
      }
    });
  }

  cancelConfirm() {
    this.showConfirm = false;
  }

  goToDashboard() {
    const isAdmin = (typeof window !== 'undefined') ? localStorage.getItem('isadmin') : null;
    if (isAdmin === 'true') {
      this.router.navigate(['/home-admin']);
    } else {
      this.router.navigate(['/home']);
    }
  }

downloadReceipt() {
  const receiptElement = document.getElementById('receipt-section');
  if (!receiptElement) return;

  html2canvas(receiptElement).then(canvas => {
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const imgHeight = canvas.height * imgWidth *9/ canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(`velo-receipt-${this.paymentResult.paymentId || 'receipt'}.pdf`);
  });
}
}