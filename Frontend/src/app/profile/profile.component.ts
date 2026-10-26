import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { NavbarComponent } from '../shared/navbar/navbar.component';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, NavbarComponent]
})
export class ProfileComponent implements OnInit {
  customerName: string = 'Customer';
  showProfileMenu: boolean = false;
  customerInitial: string = 'A';

  currentUser = {
    id: '',
    name: '',
    contact: '',
    email: '',
    address: '',
    totalBookings: 0 // No longer used in UI but kept for data integrity
  };
  oldPwd = '';
  newPwd = '';
  confirmPwd = '';
  passwordError = '';

  constructor(private router: Router, private http: HttpClient) {}

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }

  ngOnInit() {
    this.customerName = this.isBrowser() ? (localStorage.getItem('customerName') || 'Customer') : 'Customer';

    if (this.customerName && this.customerName.trim().length > 0) {
      const parts = this.customerName.trim().split(' ');
      if (parts.length === 1) {
        this.customerInitial = parts[0][0].toUpperCase();
      } else {
        this.customerInitial =
          parts[0][0].toUpperCase() + parts[parts.length - 1][0].toUpperCase();
      }
    } else {
      this.customerInitial = 'C';
    }

    if (this.isBrowser()) {
      this.currentUser.id = localStorage.getItem('customerId') || '';
      this.currentUser.name = localStorage.getItem('customerName') || '';
      this.currentUser.contact = localStorage.getItem('customerContact') || '';
      this.currentUser.email = localStorage.getItem('customerEmail') || '';
      this.currentUser.address = localStorage.getItem('customerAddress') || '';
      this.customerInitial = this.currentUser.name
        ? this.currentUser.name.charAt(0).toUpperCase()
        : 'U';
    } else {
      this.currentUser = {
        id: '',
        name: '',
        contact: '',
        email: '',
        address: '',
        totalBookings: 0,
      };
      this.customerInitial = 'A';
    }
  }

  navigateTo(path: string) {
    this.showProfileMenu = false; // close dropdown on navigation
    if (path === 'logout') {
      if (this.isBrowser()) localStorage.clear();
      this.router.navigate(['/']);
    } else if (path === 'home') {
      const isAdmin = this.isBrowser() ? localStorage.getItem('isadmin') : null;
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

  onChangePassword() {
    this.passwordError = '';

    if (this.newPwd !== this.confirmPwd) {
      this.passwordError = 'Passwords do not match';
      return;
    }

    if (this.oldPwd === this.newPwd) {
      this.passwordError = 'New password must be different from old password';
      return;
    }

    // Call backend API to change password
    const customerId = this.currentUser.id || (this.isBrowser() ? localStorage.getItem('customerId') : null);
    if (!customerId) {
      this.passwordError = 'Unable to determine customer id.';
      return;
    }

    const url = `http://localhost:8081/api/profile/${customerId}/change-password`;
    const body = {
      oldP: this.oldPwd,
      newP: this.newPwd
    };

    // Debug: log payload and url so we can verify what the frontend sends
    console.debug('profile.changePassword ->', { url, body });

    this.http.post<any>(url, body).subscribe(
      (resp) => {
        // Expecting { message: string, customerId: string }
        const message = resp?.message || 'Password changed successfully!';
        const returnedId = resp?.customerId || customerId;
        alert(message);
        // Optionally update local copy if needed
        if (returnedId) {
          localStorage.setItem('customerId', returnedId);
        }
        this.oldPwd = '';
        this.newPwd = '';
        this.confirmPwd = '';
        this.passwordError = '';
      },
      (err) => {
        const backendMsg = err?.error?.message || err?.error || err?.message || null;
        if (backendMsg) {
          this.passwordError = typeof backendMsg === 'string' ? backendMsg : JSON.stringify(backendMsg);
        } else {
          this.passwordError = 'Failed to change password. Please try again.';
        }
      }
    );
  }

  onLogout() {
    alert('Sure to Logout');
    if (this.isBrowser()) localStorage.clear();
    this.router.navigate(['/']);
  }

  onRemoveAccount() {
    alert('Account removal requested (mocked)');
  }
}
