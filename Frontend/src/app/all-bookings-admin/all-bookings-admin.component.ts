import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import jsPDF from 'jspdf';

interface Booking {
  customerId: string;
  customerName: string;
  bookingId: string;
  bookingDate: string;
  receiverName: string;
  receiverAddress?: string;
  parcelStatus?: string;
  amount: number;
}


@Component({
  selector: 'all-bookings-admin',
  templateUrl: './all-bookings-admin.component.html',
  styleUrls: ['./all-bookings-admin.component.css'],
  standalone : true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule]
})
export class AllBookingsAdminComponent implements OnInit {
  bookings: Booking[] = [];
  filtered: Booking[] = [];
  filters = {
    customerId: '',
    bookingId: '',
    bookingDate: '',
    status: ''
  };
  statusOptions: Array<{ key: string; label: string }> = [];
  // server pagination
  page = 0; // zero-based for server
  pageSize = 10;
  totalPages = 0;
  totalElements = 0;

  constructor(private http: HttpClient,private router :Router) {}
navigateTo(path: string) {
      if (path === 'home') {
        const isAdmin = (typeof window !== 'undefined') ? localStorage.getItem('isadmin') : null;
        if (isAdmin === 'true') this.router.navigate(['/home-admin']);
        else this.router.navigate(['/home']);
        return;
      }
      if (path === 'logout') {
        if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
          localStorage.clear();
        }
        this.router.navigate(['/']);
      } else if (path === 'booking-service-admin') {
        this.router.navigate(['/booking-admin']);
      } else if (path === 'all-bookings') {
        this.router.navigate(['/all-bookings-admin']);
      } else if (path === 'view-all-feedback') {
        this.router.navigate(['/view-all-feedback']);
      } else {
        this.router.navigate([path]);
      }
    }
  ngOnInit() {
    this.fetchData();
  }

  fetchData() {
    const url = `http://localhost:8081/api/officer/bookings/all?page=${this.page}&size=${this.pageSize}`;
    this.http.get<any>(url).subscribe(res => {
      const content: Booking[] = res?.content || [];
      // Sort DESC by date locally
      this.bookings = content.sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime());
      this.buildStatusOptions();
      this.totalPages = res?.totalPages || 0;
      this.totalElements = res?.totalElements || (this.bookings.length || 0);
      this.applyFilters();
    }, err => {
      console.error('Failed to fetch bookings', err);
      this.bookings = [];
      this.statusOptions = [];
      this.filtered = [];
    });
  }

  private normalizeStatusKey(s: string | undefined | null): string {
    if (!s) return '';
    const raw = s.toString().trim().toLowerCase();
    const synonyms: { [k: string]: string } = {
      'is assigned': 'is_assigned',
      'assigned': 'is_assigned',
      'assigned to rider': 'is_assigned',
      'in transit': 'in_transit',
      'in-transit': 'in_transit',
      'picked up': 'picked_up',
      'pickedup': 'picked_up',
      'picked_up': 'picked_up',
      'delivered': 'delivered',
      'pending': 'pending',
      'cancelled': 'cancelled',
      'canceled': 'cancelled'
    };
    if (synonyms[raw]) return synonyms[raw];
    // Fallback: replace non-alphanum with underscores
    return raw.replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
  }

  private labelForKey(key: string): string {
    if (!key) return '';
    const labels: { [k: string]: string } = {
      is_assigned: 'Is Assigned',
      in_transit: 'In Transit',
      picked_up: 'Picked Up',
      delivered: 'Delivered',
      pending: 'Pending',
      cancelled: 'Cancelled'
    };
    if (labels[key]) return labels[key];
    // Fallback: title-case the key
    return key.split('_').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
  }

  buildStatusOptions() {
    const set = new Set<string>();
    this.bookings.forEach(b => {
      const key = this.normalizeStatusKey(b.parcelStatus);
      if (key) set.add(key);
    });
    // Ensure 'is_assigned' canonical key is always available
    set.add('is_assigned');
    this.statusOptions = Array.from(set).map(k => ({ key: k, label: this.labelForKey(k) }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }
  applyFilters() {
    this.filtered = this.bookings.filter(b => (
      (!this.filters.customerId || b.customerId.includes(this.filters.customerId)) &&
      (!this.filters.bookingId || b.bookingId.includes(this.filters.bookingId)) &&
      (!this.filters.bookingDate || b.bookingDate.startsWith(this.filters.bookingDate)) &&
      (!this.filters.status || this.normalizeStatusKey(b.parcelStatus) === this.filters.status)
    ));
  }

  changePage(newPage: number) {
    if (newPage < 0) return;
    const maxPages = this.pageCount();
    if (maxPages && newPage >= maxPages) return;
    this.page = newPage;
    this.fetchData();
  }

  get paged() {
    return this.filtered;
  }

  pageCount() {
    return this.totalPages || Math.ceil(this.totalElements / this.pageSize || 1);
  }

  exportExcel() {
    let csv = 'S.No,Customer ID,Customer Name,Booking ID,Booking Date,Receiver Name,Receiver Address,Amount,Status\n';
    this.filtered.forEach((b, idx) => {
      csv += `${idx + 1},${b.customerId},${b.customerName},${b.bookingId},${b.bookingDate},${b.receiverName},${b.receiverAddress || ''},${b.amount},${b.parcelStatus || ''}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'bookings.csv';
    link.click();
  }

  exportCurrentGrid() {
    const rows = this.paged || [];
    let csv = 'S.No,Customer ID,Customer Name,Booking ID,Booking Date,Receiver Name,Receiver Address,Amount,Status\n';
    rows.forEach((b, i) => {
      const sno = this.page * this.pageSize + i + 1;
      csv += `${sno},${b.customerId},${b.customerName},${b.bookingId},${b.bookingDate},${b.receiverName},${b.receiverAddress || ''},${b.amount},${b.parcelStatus || ''}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `bookings_page_${this.page + 1}.csv`;
    link.click();
  }

  exportCurrentGridPdf() {
    const rows = this.paged || [];
    if (!rows.length) {
      alert('No rows to export');
      return;
    }
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 10; // mm
    const usableWidth = pageWidth - margin * 2;
    const startYInitial = 20;
    const lineHeight = 3.6; // mm per line approx

    // Define approximate column width proportions
    const colWidths = [0.04, 0.12, 0.15, 0.12, 0.12, 0.14, 0.2, 0.07, 0.14];
    const totalProp = colWidths.reduce((s, v) => s + v, 0);
    const widths = colWidths.map(p => (p / totalProp) * usableWidth);

    // Title
    const title = `Bookings - Page ${this.page + 1}`;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(title, margin, 14);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');

    const headers = ['S.No','Customer ID','Customer Name','Booking ID','Booking Date','Receiver Name','Receiver Address','Amount','Status'];
    let y = startYInitial;

    const drawRow = (cells: string[]) => {
      const cellLines = cells.map((text, idx) => {
        const w = widths[idx] - 2;
        return doc.splitTextToSize(text || '', w);
      });
      const rowLines = Math.max(...cellLines.map(c => c.length));
      const rowHeight = rowLines * lineHeight;
      if (y + rowHeight > pageHeight - margin) {
        doc.addPage();
        y = margin + 6;
      }
      let x = margin;
      for (let i = 0; i < cells.length; i++) {
        const lines = cellLines[i];
        for (let li = 0; li < lines.length; li++) {
          doc.text(lines[li], x + 1, y + (li + 1) * lineHeight - (lineHeight - 3));
        }
        x += widths[i];
      }
      y += rowHeight + 1.4;
    };

    doc.setFont('helvetica', 'bold');
    drawRow(headers);
    doc.setFont('helvetica', 'normal');

    rows.forEach((b: Booking, i: number) => {
      const sno = (this.page * this.pageSize + i + 1).toString();
      const r = [
        sno,
        b.customerId || '',
        b.customerName || '',
        b.bookingId || '',
        b.bookingDate || '',
        b.receiverName || '',
        b.receiverAddress || '',
        b.amount != null ? b.amount.toString() : '',
        b.parcelStatus || ''
      ].map(String);
      drawRow(r);
    });

    doc.save(`bookings_page_${this.page + 1}.pdf`);
  }

  exportPdf() {
    // For a real app, use jsPDF or similar
    window.print(); // Quick 'save as PDF' using browser
  }
}
