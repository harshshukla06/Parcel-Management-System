package com.parcelManagement.bean;

public class Officer_AllBookingsResponse {

    private String customerId;
    private String customerName;
    private String bookingId;
    private String receiverName;
    private String receiverAddress;
    private String parcelStatus;
    private double amount;
    private String bookingDate;

    // 🔥 DEFAULT CONSTRUCTOR (Required by Jackson)
    public Officer_AllBookingsResponse() {
    }

    // 🔥 PARAMETERIZED CONSTRUCTOR
    public Officer_AllBookingsResponse(String customerId, String customerName,
                                       String bookingId, String bookingDate,
                                       String receiverName, String receiverAddress,
                                       double amount, String parcelStatus) {
        this.customerId = customerId;
        this.customerName = customerName;
        this.bookingId = bookingId;
        this.bookingDate = bookingDate;
        this.receiverName = receiverName;
        this.receiverAddress = receiverAddress;
        this.amount = amount;
        this.parcelStatus = parcelStatus;
    }

    // 🔥 GETTERS & SETTERS (Required by Jackson)
    public String getCustomerId() { return customerId; }
    public void setCustomerId(String customerId) { this.customerId = customerId; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public String getBookingId() { return bookingId; }
    public void setBookingId(String bookingId) { this.bookingId = bookingId; }

    public String getBookingDate() { return bookingDate; }
    public void setBookingDate(String bookingDate) { this.bookingDate = bookingDate; }

    public String getReceiverName() { return receiverName; }
    public void setReceiverName(String receiverName) { this.receiverName = receiverName; }

    public String getReceiverAddress() { return receiverAddress; }
    public void setReceiverAddress(String receiverAddress) { this.receiverAddress = receiverAddress; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public String getParcelStatus() { return parcelStatus; }
    public void setParcelStatus(String parcelStatus) { this.parcelStatus = parcelStatus; }
}
