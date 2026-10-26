package com.parcelManagement.model;

import java.time.LocalDate;

import jakarta.persistence.*;

@Entity
public class Customer_Parcel_Booking {
	@Id
    //@GeneratedValue(strategy = GenerationType.IDENTITY) <-- REMOVE THIS
    @Column(unique = true)
    private String bookingId;
    private String bookingDate;
    private String parcelStatus = "Booked";

    // Add corresponding getters/setters:
    public String getBookingDate() { return bookingDate; }
    public void setBookingDate(String bookingDate) { this.bookingDate = bookingDate; }
    public String getParcelStatus() { return parcelStatus; }
    public void setParcelStatus(String parcelStatus) { this.parcelStatus = parcelStatus; }

    private String senderName;
    private String senderAddress;
    private String senderContact;
    private String receiverName;
    private String receiverAddress;
    private String receiverPin;
    private String receiverMobile;
    private int parcelWeightInGram;
    private String parcelContentsDescription;
    private String parcelDeliveryType;
    private String parcelPackingPreference;
    private String parcelPickupTime;
    private String parcelDropoffTime;
    private double parcelServiceCost;
    private String customerId;
    
    private LocalDate dateOfBooking = LocalDate.now();

//    @Enumerated(EnumType.STRING)
//    private ParcelStatus parcelStatus = ParcelStatus.NEW;   // Default Status


    
    

    public LocalDate getDateOfBooking() {
		return dateOfBooking;
	}
	public void setDateOfBooking(LocalDate dateOfBooking) {
		this.dateOfBooking = dateOfBooking;
	}
	
	public String getCustomerId() { return customerId; }
    public void setCustomerId(String customerId) { this.customerId = customerId; }

    // All other fields/getters/setters remain as before

    // Getters and Setters
    public String getBookingId() { return bookingId; }
    public void setBookingId(String bookingId) { this.bookingId = bookingId; }

    public String getSenderName() { return senderName; }
    public void setSenderName(String senderName) { this.senderName = senderName; }

    public String getSenderAddress() { return senderAddress; }
    public void setSenderAddress(String senderAddress) { this.senderAddress = senderAddress; }

    public String getSenderContact() { return senderContact; }
    public void setSenderContact(String senderContact) { this.senderContact = senderContact; }

    public String getReceiverName() { return receiverName; }
    public void setReceiverName(String receiverName) { this.receiverName = receiverName; }

    public String getReceiverAddress() { return receiverAddress; }
    public void setReceiverAddress(String receiverAddress) { this.receiverAddress = receiverAddress; }

    public String getReceiverPin() { return receiverPin; }
    public void setReceiverPin(String receiverPin) { this.receiverPin = receiverPin; }

    public String getReceiverMobile() { return receiverMobile; }
    public void setReceiverMobile(String receiverMobile) { this.receiverMobile = receiverMobile; }

    public int getParcelWeightInGram() { return parcelWeightInGram; }
    public void setParcelWeightInGram(int parcelWeightInGram) { this.parcelWeightInGram = parcelWeightInGram; }

    public String getParcelContentsDescription() { return parcelContentsDescription; }
    public void setParcelContentsDescription(String parcelContentsDescription) { this.parcelContentsDescription = parcelContentsDescription; }

    public String getParcelDeliveryType() { return parcelDeliveryType; }
    public void setParcelDeliveryType(String parcelDeliveryType) { this.parcelDeliveryType = parcelDeliveryType; }

    public String getParcelPackingPreference() { return parcelPackingPreference; }
    public void setParcelPackingPreference(String parcelPackingPreference) { this.parcelPackingPreference = parcelPackingPreference; }

    public String getParcelPickupTime() { return parcelPickupTime; }
    public void setParcelPickupTime(String string) { this.parcelPickupTime = string; }

    public String getParcelDropoffTime() { return parcelDropoffTime; }
    public void setParcelDropoffTime(String parcelDropoffTime) { this.parcelDropoffTime = parcelDropoffTime; }

    public double getParcelServiceCost() { return parcelServiceCost; }
    public void setParcelServiceCost(double parcelServiceCost) { this.parcelServiceCost = parcelServiceCost; }

}
