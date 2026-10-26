package com.parcelManagement.bean;

import java.time.LocalDate;

public class Officer_TrackingResponse {

	    private String bookingId;

	    // Sender details
	    private String senderName;
	    private String senderAddress;
	    private String senderContact;

	    // Receiver details
	    private String receiverName;
	    private String receiverAddress;

	    private String bookingDate;
	    private String parcelStatus;

	    public Officer_TrackingResponse(
	            String bookingId,
	            String senderName,
	            String senderAddress,
	            String senderContact,
	            String receiverName,
	            String receiverAddress,
	            String bookingDate,
	            String parcelStatus) {

	        this.bookingId = bookingId;
	        this.senderName = senderName;
	        this.senderAddress = senderAddress;
	        this.senderContact = senderContact;
	        this.receiverName = receiverName;
	        this.receiverAddress = receiverAddress;
	        this.bookingDate = bookingDate;
	        this.parcelStatus = parcelStatus;
	    }

		public String getBookingId() {
			return bookingId;
		}

		public void setBookingId(String bookingId) {
			this.bookingId = bookingId;
		}

		public String getSenderName() {
			return senderName;
		}

		public void setSenderName(String senderName) {
			this.senderName = senderName;
		}

		public String getSenderAddress() {
			return senderAddress;
		}

		public void setSenderAddress(String senderAddress) {
			this.senderAddress = senderAddress;
		}

		public String getSenderContact() {
			return senderContact;
		}

		public void setSenderContact(String senderContact) {
			this.senderContact = senderContact;
		}

		public String getReceiverName() {
			return receiverName;
		}

		public void setReceiverName(String receiverName) {
			this.receiverName = receiverName;
		}

		public String getReceiverAddress() {
			return receiverAddress;
		}

		public void setReceiverAddress(String receiverAddress) {
			this.receiverAddress = receiverAddress;
		}

		public String getBookingDate() {
			return bookingDate;
		}

		public void setBookingDate(String bookingDate) {
			this.bookingDate = bookingDate;
		}

		public String getParcelStatus() {
			return parcelStatus;
		}

		public void setParcelStatus(String parcelStatus) {
			this.parcelStatus = parcelStatus;
		}

	    // getters & setters
	    
	}
