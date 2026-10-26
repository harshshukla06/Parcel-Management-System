import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // IMPORT THIS
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-admin-check',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './admin-check.component.html',
  styleUrls: ['./admin-check.component.css']
})
export class AdminCheckComponent {
  adminId: string = '';
  password: string = '';

  isVerifying = false;
  error: string = '';
  success: boolean = false;

  constructor(private router: Router, private http: HttpClient) {}

  onSubmit() {
    this.error = '';
    this.success = false;
    this.isVerifying = true;

    const payload = { username: this.adminId, password: this.password };

    this.http.post<any>('/api/auth/admin/login', payload).subscribe({
      next: (res) => {
        this.isVerifying = false;
        // Expecting { success: true, message: ..., greeting: ... }
        if (res && res.success) {
          this.success = true;
          localStorage.setItem('isadmin', 'true');
          localStorage.setItem('adminId', this.adminId || '');
          setTimeout(() => this.router.navigate(['/home-admin']), 500);
        } else {
          this.error = res && res.message ? res.message : 'Invalid credentials';
        }
      },
      error: (err) => {
        this.isVerifying = false;
        // show backend-provided message when available
        this.error = (err && err.error && err.error.message) ? err.error.message : 'Login failed';
      }
    });
  }
}
