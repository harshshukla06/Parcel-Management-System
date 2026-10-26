package com.parcelManagement.bean;

public class Officer_BookingResponse {
	
    private String bookingId;
    private double parcelServiceCost;
    private String message;

    public String getBookingId() { return bookingId; }
    public void setBookingId(String string) { this.bookingId = string; }

    public double getParcelServiceCost() { return parcelServiceCost; }
    public void setParcelServiceCost(double parcelServiceCost) { this.parcelServiceCost = parcelServiceCost; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
	    
	}
