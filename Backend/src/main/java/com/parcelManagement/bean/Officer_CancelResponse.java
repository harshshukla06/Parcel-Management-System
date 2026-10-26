package com.parcelManagement.bean;

import java.util.List;

public class Officer_CancelResponse {

    private boolean success;
    private String message;
    private List<BookingInfo> cancelledBookings;

    public static class BookingInfo {
        private String bookingId;
        private double amount;

        public BookingInfo() {}

        public BookingInfo(String bookingId, double amount) {
            this.bookingId = bookingId;
            this.amount = amount;
        }

        public String getBookingId() { return bookingId; }
        public void setBookingId(String bookingId) { this.bookingId = bookingId; }

        public double getAmount() { return amount; }
        public void setAmount(double amount) { this.amount = amount; }
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public List<BookingInfo> getCancelledBookings() { return cancelledBookings; }
    public void setCancelledBookings(List<BookingInfo> cancelledBookings) { this.cancelledBookings = cancelledBookings; }
}
