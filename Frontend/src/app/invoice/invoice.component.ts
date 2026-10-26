import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { DatePipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule, DatePipe],
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.css'],
})
export class InvoiceComponent implements OnInit {
  customerInitial: string = 'A';
  invoice: any = null;
  loading = true;
  error: string | null = null;
  showProfileMenu: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}
navigateTo(path: string) {
    this.showProfileMenu = false; // close dropdown on navigation
    if (path === 'logout') {
      localStorage.removeItem('customerName');
      this.router.navigate(['/login']);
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
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const paymentId = params['paymentId'];
      if (paymentId) {
        this.fetchInvoice(paymentId);
      } else if (history.state && history.state['paymentId']) {
        this.fetchInvoice(history.state['paymentId']);
      } else if (history.state && history.state['payment']) {
        this.invoice = history.state['payment'];
        this.loading = false;
      } else if (localStorage.getItem('latestInvoice')) {
        this.invoice = JSON.parse(localStorage.getItem('latestInvoice')!);
        this.loading = false;
      } else {
        this.error = 'No invoice data found.';
        this.loading = false;
      }
    });
  }

  fetchInvoice(paymentId: string) {
    this.loading = true;
    this.http.get<any>(`http://localhost:8081/api/invoices/${paymentId}`)
      .subscribe({
        next: data => {
          this.invoice = data;
          this.loading = false;
        },
        error: err => {
          this.error = 'Failed to load invoice:  ' + (err.error?.message || err.message);
          this.loading = false;
        }
      });
  }

  async downloadPdf() { 
  if (typeof window === 'undefined') return;
  const element = document.getElementById('invoice-content');
  if (!element) {
    alert('Invoice content not found!');
    return;
  }
  const opt = {
  margin: 0.25,
  filename: `Invoice_${this.invoice?.invoiceNumber || 'VELO'}.pdf`,
  image: { type: 'jpeg', quality: 0.98 },
  html2canvas: { scale: 2, useCORS: true },
  jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
} as any;
  const html2pdf = (await import('html2pdf.js')).default;
  html2pdf().set(opt).from(element).save();
}
toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }
}