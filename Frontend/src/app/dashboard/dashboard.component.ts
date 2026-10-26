import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  standalone: true ,
  imports: [CommonModule, FormsModule]
})
export class DashboardComponent implements OnInit {
   showProfileMenu: boolean = false;
  customerInitial: string = 'A';
  customerName = 'Amit'; // Fetch this from user auth/profile in real app

  totalParcels = 142; // Should be fetched from backend
  thisMonthParcels = 7; // Calculate from backend data for this month

  recentActivity = [
    { parcelId: 'P120012', status: 'Delivered', timeAgo: '3 hours ago' },
    { parcelId: 'P119874', status: 'In Transit', timeAgo: '8 hours ago' },
    { parcelId: 'P119607', status: 'Cancelled', timeAgo: 'Yesterday' }
  ];
  constructor(private router: Router) {}

  ngOnInit() {
    try {
      const name = (typeof window !== 'undefined' && window.localStorage) ? localStorage.getItem('customerName') || '' : '';
      if (name && name.length > 0) this.customerInitial = name.charAt(0).toUpperCase();
    } catch (e) {}
  }

  // Pie chart data for your chart library (ng2-charts or similar)
  pieChartLabels = ['Delivered', 'Cancelled', 'In Transit'];
  pieChartData = [102, 12, 28]; // Dummy values: delivered, cancelled, in-transit
  pieChartColors = [{ backgroundColor: ['#19b378', '#e93254', '#118eea'] }];
  // For <canvas baseChart>...

  showStars = false;
navigateTo(path: string) {
    this.showProfileMenu = false; // close dropdown on navigation
    if (path === 'logout') {
      if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
        localStorage.clear();
      }
      this.router.navigate(['/']);
    } else if (path === 'dashboard') {
      this.router.navigate(['/dashboard']);
    } else if (path === 'account-details') {
      this.router.navigate(['/account-details']);
    } else if (path === 'my-profile') {
      this.router.navigate(['/profile']);
    } else if (path === 'booking-service') {
      this.router.navigate(['/booking']);
    } else if (path === 'previous-bookings') {
      this.router.navigate(['/previous-bookings']);
    } 
    else if(path === 'feedback'){
        this.router.navigate(['/feedback-c']); 
    }

      else {
      this.router.navigate([path]);
    }
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }
  // openSuggestionBox() {
  //   // Implement modal or suggestion popup logic here
  //   alert('Suggestion box opens! (Mockup)');
  // }

 
    // Implement navigation logic here (inject Router if using Angular Router)
    navigateToHome() {
  this.router.navigate([`/home`]);

    alert('Back to Homepage ');
    }
}