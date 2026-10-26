import { Component, OnInit, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../shared/navbar/navbar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  customerName: string = 'Customer';
  customerInitial: string = 'C';
  showProfileMenu: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
  this.customerName = (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') ? (localStorage.getItem('customerName') || 'Customer') : 'Customer';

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
}

  navigateTo(path: string) {
    this.showProfileMenu = false; // hide dropdown on navigation
    if (path === 'logout') {
      if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
        localStorage.clear();
      }
      this.router.navigate(['/']);
    } else if (path === 'booking-service') {
      this.router.navigate(['/booking']);
    } else if (path === 'previous-bookings') {
      this.router.navigate(['/previous-bookings']);
    } else if (path === 'home') {
      const isAdmin = (typeof window !== 'undefined') ? localStorage.getItem('isadmin') : null;
      if (isAdmin === 'true') this.router.navigate(['/home-admin']);
      else this.router.navigate(['/home']);
    } else if (path === 'my-profile') {
      this.router.navigate(['/profile']);
    } else {
      this.router.navigate([path]);
    }
  }

  scrollToContacts() {
    this.showProfileMenu = false; // hide dropdown
    const contactEl = document.getElementById('contact-info');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Toggle profile menu view
  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }

  // Hide profile menu when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const profile = document.querySelector('.profile-wrapper');
    if (profile && !profile.contains(event.target as Node)) {
      this.showProfileMenu = false;
    }
  }

  subscribe(event: Event) {
    event.preventDefault();
    const input = (event.target as HTMLFormElement).querySelector('.footer-input') as HTMLInputElement;
    const email = input ? input.value.trim() : '';
    if (!email) {
      alert('Please enter your email.');
      return;
    }
    // TODO: send email to backend or display a nice message!
    alert(`Thank you for subscribing with: ${email}`);
    input.value = '';
  }
}