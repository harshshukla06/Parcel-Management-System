package com.parcelManagement.bean;

public class PickupDropDetails_Response {

	    private String bookingId;
	    private String fullName;
	    private String address;
	    private String receiverName;
	    private String receiverAddress;
	    private String bookingDate;
	    private String parcelStatus;
	    private String pickupTime;
	    private String dropoffTime;

	    public PickupDropDetails_Response(String bookingId, String fullName, String address,
	                                     String receiverName, String receiverAddress,
	                                     String bookingDate, String parcelStatus,
	                                     String pickupTime, String dropoffTime) {

	        this.bookingId = bookingId;
	        this.fullName = fullName;
	        this.address = address;
	        this.receiverName = receiverName;
	        this.receiverAddress = receiverAddress;
	        this.bookingDate = bookingDate;
	        this.parcelStatus = parcelStatus;
	        this.pickupTime = pickupTime;
	        this.dropoffTime = dropoffTime;
	    }

	    // getters
	    public String getBookingId() { return bookingId; }
	    public String getFullName() { return fullName; }
	    public String getAddress() { return address; }
	    public String getReceiverName() { return receiverName; }
	    public String getReceiverAddress() { return receiverAddress; }
	    public String getBookingDate() { return bookingDate; }
	    public String getParcelStatus() { return parcelStatus; }
	    public String getPickupTime() { return pickupTime; }
	    public String getDropoffTime() { return dropoffTime; }
	}
