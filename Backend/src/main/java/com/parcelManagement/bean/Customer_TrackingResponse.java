package com.parcelManagement.bean;

public class Customer_TrackingResponse {
    private String bookingId;
	private String recName;
    private String recAddress;
    private String bookingDate;
    private String parcelStatus;

    public String getBookingId() { return bookingId; }
    public void setBookingId(String string) { this.bookingId = string; }
    public String getRecName() { return recName; }
    public void setRecName(String recName) { this.recName = recName; }
    public String getRecAddress() { return recAddress; }
    public void setRecAddress(String recAddress) { this.recAddress = recAddress; }
    public String getBookingDate() { return bookingDate; }
    public void setBookingDate(String bookingDate) { this.bookingDate = bookingDate; }
    public String getParcelStatus() { return parcelStatus; }
    public void setParcelStatus(String parcelStatus) { this.parcelStatus = parcelStatus; }
}
