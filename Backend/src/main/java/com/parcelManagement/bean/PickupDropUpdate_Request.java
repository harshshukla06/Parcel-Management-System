package com.parcelManagement.bean;

public class PickupDropUpdate_Request {

    private String bookingId;
    private String newPickupTime;   // ISO datetime string
    private String newDropoffTime;  // ISO datetime string

    public String getBookingId() {
        return bookingId;
    }

    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
    }

    public String getNewPickupTime() {
        return newPickupTime;
    }

    public void setNewPickupTime(String newPickupTime) {
        this.newPickupTime = newPickupTime;
    }

    public String getNewDropoffTime() {
        return newDropoffTime;
    }

    public void setNewDropoffTime(String newDropoffTime) {
        this.newDropoffTime = newDropoffTime;
    }
}
