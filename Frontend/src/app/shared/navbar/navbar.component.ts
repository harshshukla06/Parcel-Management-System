import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit{
  
  customerName: string = 'Customer';
   customerInitial: string = 'C';
  ngOnInit(): void {
    try {
      const str = (typeof window !== 'undefined' && window.localStorage) ? localStorage.getItem('customerName') : null;
      if (str) {
        this.customerName = str;
        this.customerInitial = str.charAt(0).toUpperCase();
      }
    } catch (e) {
      // running in non-browser environment or access denied — leave defaults
    }
  }
 
  @Input() mode: string = 'customer'; // 'customer' or 'admin'
  @Output() onNavigate = new EventEmitter<string>();
  
  showProfileMenu: boolean = false;
  
  
  constructor(private router: Router) {}

  navigateTo(path: string) {
    this.onNavigate.emit(path);
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }

  logout() {
    const isAdmin = (typeof window !== 'undefined' && localStorage.getItem('isadmin') === 'true');

    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      localStorage.clear();
    }

    // Emit for existing navigation handling so non-admin flows keep working
    this.onNavigate.emit('logout');

    if (isAdmin) {
      // For admin do a full logout: navigate to landing and force full reload
      try {
        // navigate first (SPA navigation)
        this.router.navigate(['']).then(() => {
          // then force a full page reload to clear any in-memory state
          if (typeof window !== 'undefined') {
            window.location.reload();
          }
        });
      } catch (e) {
        if (typeof window !== 'undefined') {
          window.location.href = '/';
        }
      }
    }
  }
}
