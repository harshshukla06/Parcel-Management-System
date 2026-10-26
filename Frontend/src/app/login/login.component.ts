import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginData = { customerId: '', password: '' };
  error :string | null = '';
  success: string | null = '';
  redirectMessage: string | null = '';

  constructor(private http: HttpClient, private router: Router) {}
closeMessage() {
  this.error = null;
  this.success = null;
  this.redirectMessage = null;
}
  onLogin() {
    if (!this.loginData.customerId.trim() || !this.loginData.password.trim()) {
      this.error = 'Please fill in both Customer ID and Password.';
      this.success = '';
      return;
    }
    this.error = '';
    this.success = '';

    // Only ONE HTTP POST here:
    this.http.post<any>('http://localhost:8081/api/auth/login', this.loginData)
      .subscribe(res => {
        if (res.success) {
  this.success = res.greeting || res.message;
  this.error = '';

        localStorage.setItem('customerName', res.greeting?.replace('Welcome, ', '').replace('!', '') || '');
        // mark this session as customer (not admin)
        localStorage.setItem('isadmin', 'false');
        // store customerId for later use
        localStorage.setItem('customerId', this.loginData.customerId || '');

        // Try to persist useful customer contact info (address & mobile) when available in the login response
        try {
          const profile: any = res.customer || res.data || res.user || res.profile || res;
          const address = profile?.address || profile?.addressLine || profile?.customerAddress || profile?.userAddress || '';
          const mobile = profile?.mobileNumber || profile?.mobile || profile?.contact || profile?.customerContact || '';
          if (address && typeof address === 'string') {
            localStorage.setItem('customerAddress', address);
          }
          if (mobile) {
            localStorage.setItem('customerContact', String(mobile));
          }
          if (profile?.email) localStorage.setItem('customerEmail', profile.email);
        } catch (e) {
          // ignore extraction errors and proceed — storing extras is best-effort
        }

        // If this login is a customer session (not admin), attempt to fetch the full profile
        try {
          const isAdmin = !!(res?.isAdmin || res?.isadmin || (res?.role && String(res.role).toLowerCase().includes('admin')) || res?.admin);
          if (!isAdmin) {
            this.fetchAndStoreCustomerProfile(this.loginData.customerId || '');
          }
        } catch (e) {
          // ignore and continue
        }

  this.redirectMessage = 'Redirecting to the home page in a few seconds...';

  setTimeout(() => this.router.navigate(['/home']), 5000);
} else {
          this.error = res.message || 'Login failed. Please check your credentials.';
          this.success = '';
        }
      }, err => {
        if(err.error && err.error.error){
            this.error = err.error.error;
        }
        else{
        this.error = 'Server error. Please try again.';}
        this.success = '';
      });
  }

  onReset() {
    this.loginData = { customerId: '', password: '' };
    this.error = '';
    this.success = '';
  }
  goHome() {
  this.router.navigate(['/home']);
}

  goToRegister() {
    this.router.navigate(['/register']);
  }

  // Fetch the canonical profile endpoint and store the entire response into localStorage.
  // This calls `/api/profile/{id}/profile` in the background and stores each response property.
  private fetchAndStoreCustomerProfile(customerId: string) {
    if (!customerId) return;
    const url = `http://localhost:8081/api/profile/${customerId}/profile`;

    this.http.get<any>(url).subscribe(
      resp => {
        if (!resp) return;

        // If backend nests profile under a key, unwrap it.
        const profile = resp.customer || resp.data || resp.profile || resp || {};

        // Store every top-level property of the profile into localStorage (stringify objects)
        try {
          Object.keys(profile).forEach(key => {
            try {
              const val = (profile as any)[key];
              if (val === null || val === undefined) return;
              if (typeof val === 'object') {
                localStorage.setItem(key, JSON.stringify(val));
              } else {
                localStorage.setItem(key, String(val));
              }
            } catch (e) {
              // ignore individual property failures
            }
          });
        } catch (e) {
          // ignore
        }

        // Also store a canonical full-profile JSON blob
        try { localStorage.setItem('customerProfile', JSON.stringify(profile)); } catch (e) {}

        // For backwards compatibility, also set some common keys if present
        try {
          const address = profile?.address || profile?.addressLine || profile?.customerAddress || profile?.userAddress || '';
          const mobile = profile?.mobileNumber || profile?.mobile || profile?.contact || profile?.customerContact || '';
          if (address && typeof address === 'string') localStorage.setItem('customerAddress', address);
          if (mobile) localStorage.setItem('customerContact', String(mobile));
          if (profile?.email) localStorage.setItem('customerEmail', profile.email);
        } catch (e) {}
      },
      err => {
        // Silent failure — background best-effort fetch
      }
    );
  }

}
