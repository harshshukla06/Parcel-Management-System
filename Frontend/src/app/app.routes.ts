import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./landing/landing.component').then(m => m.LandingComponent) },
  { path: 'admin-check', loadComponent: () => import('./admin-check/admin-check.component').then(m => m.AdminCheckComponent) },
  { path: 'register', loadComponent: () => import('./register/register.component').then(m => m.RegisterComponent) },
  { path: 'login', loadComponent: () => import('./login/login.component').then(m => m.LoginComponent) },
  { path: 'home', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
  { path: 'home-admin', loadComponent: () => import('./home-admin/home-admin.component').then(m => m.HomeAdminComponent) },
  { path: 'booking', loadComponent: () => import('./booking/booking.component').then(m => m.BookingComponent) },
{ path: 'booking-admin', loadComponent: () => import('./booking-admin/booking-admin.component').then(m => m.BookingAdminComponent) },
{ path: 'tracking', loadComponent: () => import('./tracking/tracking.component').then(m => m.TrackingComponent) },
{ path: 'tracking-admin', loadComponent: () => import('./tracking-admin/tracking-admin.component').then(m => m.TrackingAdminComponent) },
{ path: 'previous-bookings', loadComponent: () => import('./previous-bookings/previous-bookings.component').then(m => m.PreviousBookingsComponent) },
{ path: 'pickup-scheduling-admin', loadComponent: () => import('./pickup-scheduling-admin/pickup-scheduling-admin.component').then(m => m.PickupSchedulingAdminComponent) },
{ path: 'delivery-status-admin', loadComponent: () => import('./delivery-status-admin/delivery-status-admin.component').then(m => m.DeliveryStatusAdminComponent) },
{ path: 'payment', loadComponent: () => import('./payment/payment.component').then(m => m.PaymentComponent) },
{ path: 'invoice', loadComponent: () => import('./invoice/invoice.component').then(m => m.InvoiceComponent) },
{ path: 'all-bookings-admin', loadComponent: () => import('./all-bookings-admin/all-bookings-admin.component').then(m => m.AllBookingsAdminComponent) },
{ path: 'profile', loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent) },
{ path: 'feedback-c', loadComponent: () => import('./feedback-c/feedback-c.component').then(m => m.FeedbackComponent) },
{ path: 'view-all-feedback', loadComponent: () => import('./view-all-feedback/view-all-feedback.component').then(m => m.AdminFeedbacksComponent) },
{ path: '**', redirectTo: '' }
];
