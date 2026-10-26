import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home-admin.component.html',
  styleUrls: ['./home-admin.component.css']
})
export class HomeAdminComponent implements OnInit {
  welcomeMessage = 'Welcome, Admin!';
  
  // Dashboard stats
  totalUsers = 0;
  totalOrders = 0;
  totalRevenue = 0;
  cancelledOrders = 0;
  loading = true;
  error: string | null = null;

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit() {
    this.loadDashboardStats();
  }

  loadDashboardStats() {
    this.loading = true;
    this.error = null;

    // Fetch total users
    this.http.get<any>('http://localhost:8081/api/admin/users/count').subscribe({
      next: (res) => {
        this.totalUsers = res.count || res.total || 0;
        console.log('Total users:', this.totalUsers);
      },
      error: (err) => console.error('Failed to load users count:', err)
    });

    // Fetch total orders
    this.http.get<any>('http://localhost:8081/api/admin/bookings/count').subscribe({
      next: (res) => {
        this.totalOrders = res.count || res.total || 0;
        console.log('Total orders:', this.totalOrders);
      },
      error: (err) => console.error('Failed to load orders count:', err)
    });

    // Fetch total revenue (sum of all bills)
    this.http.get<any>('http://localhost:8081/api/admin/revenue/total').subscribe({
      next: (res) => {
        this.totalRevenue = res.totalRevenue || res.total || 0;
        console.log('Total revenue:', this.totalRevenue);
      },
      error: (err) => console.error('Failed to load revenue:', err)
    });

    // Fetch cancelled orders
    this.http.get<any>('http://localhost:8081/api/admin/bookings/cancelled/count').subscribe({
      next: (res) => {
        this.cancelledOrders = res.count || res.total || 0;
        console.log('Cancelled orders:', this.cancelledOrders);
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load cancelled orders:', err);
        this.loading = false;
      }
    });
  }

navigateTo(path: string) {
  if (path === 'home') {
    // ensure admin home is reachable
    this.router.navigate(['/home-admin']);
    return;
  }
  if (path === 'logout') {
    this.router.navigate(['']); // Landing page
  } else if (path === 'login') {
    this.router.navigate(['/login']);
  } else if (path === 'book-service') {
    this.router.navigate(['/booking-admin']);
  } 
  else if (path === 'tracking') {
    this.router.navigate(['/tracking-admin']);
  } 
  else if(path ==='pickup-scheduling-admin') {
    this.router.navigate(['/pickup-scheduling-admin']);
  }
  else if(path==='delivery-status-admin'){
    this.router.navigate(['/delivery-status-admin']);
  }
  else if(path==='all-bookings-admin'){
    this.router.navigate(['/all-bookings-admin']);
  }
  else if(path==='view-all-feedback'){
    this.router.navigate(['/view-all-feedback']);
  }
  }
}


