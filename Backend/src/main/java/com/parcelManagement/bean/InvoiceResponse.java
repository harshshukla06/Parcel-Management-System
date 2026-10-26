package com.parcelManagement.bean;

import java.time.LocalDateTime;

public class InvoiceResponse {

    private Long bookingId;
    private String paymentId;
    private String transactionId;
    private String invoiceNumber;
    

    private java.time.LocalDateTime transactionDate;
    private String transactionType;
    private java.math.BigDecimal transactionAmount;
    private String transactionStatus;
 
    
    private String receiverName;
    private String receiverAddress;
    private String receiverPin;
    private String receiverMobile;

    private Double parcelWeight;
    private String parcelContentsDescription;
    private String parcelDeliveryType;
    private String parcelPackingPreference;

    private LocalDateTime parcelPickupTime;
    private LocalDateTime parcelDropoffTime;

    private Double parcelServiceCost;
    private LocalDateTime parcelPaymentTime;
	public Long getBookingId() {
		return bookingId;
	}
	public void setBookingId(Long bookingId) {
		this.bookingId = bookingId;
	}
	public String getPaymentId() {
		return paymentId;
	}
	public void setPaymentId(String paymentId) {
		this.paymentId = paymentId;
	}
	public String getTransactionId() {
		return transactionId;
	}
	public void setTransactionId(String transactionId) {
		this.transactionId = transactionId;
	}
	public String getInvoiceNumber() {
		return invoiceNumber;
	}
	public void setInvoiceNumber(String invoiceNumber) {
		this.invoiceNumber = invoiceNumber;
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
	public String getReceiverPin() {
		return receiverPin;
	}
	public void setReceiverPin(String receiverPin) {
		this.receiverPin = receiverPin;
	}
	public String getReceiverMobile() {
		return receiverMobile;
	}
	public void setReceiverMobile(String receiverMobile) {
		this.receiverMobile = receiverMobile;
	}
	public Double getParcelWeight() {
		return parcelWeight;
	}
	public void setParcelWeight(Double parcelWeight) {
		this.parcelWeight = parcelWeight;
	}
	public String getParcelContentsDescription() {
		return parcelContentsDescription;
	}
	public void setParcelContentsDescription(String parcelContentsDescription) {
		this.parcelContentsDescription = parcelContentsDescription;
	}
	public String getParcelDeliveryType() {
		return parcelDeliveryType;
	}
	public void setParcelDeliveryType(String parcelDeliveryType) {
		this.parcelDeliveryType = parcelDeliveryType;
	}
	public String getParcelPackingPreference() {
		return parcelPackingPreference;
	}
	public void setParcelPackingPreference(String parcelPackingPreference) {
		this.parcelPackingPreference = parcelPackingPreference;
	}
	public LocalDateTime getParcelPickupTime() {
		return parcelPickupTime;
	}
	public void setParcelPickupTime(LocalDateTime parcelPickupTime) {
		this.parcelPickupTime = parcelPickupTime;
	}
	public LocalDateTime getParcelDropoffTime() {
		return parcelDropoffTime;
	}
	public void setParcelDropoffTime(LocalDateTime parcelDropoffTime) {
		this.parcelDropoffTime = parcelDropoffTime;
	}
	public Double getParcelServiceCost() {
		return parcelServiceCost;
	}
	public void setParcelServiceCost(Double parcelServiceCost) {
		this.parcelServiceCost = parcelServiceCost;
	}
	public LocalDateTime getParcelPaymentTime() {
		return parcelPaymentTime;
	}
	public void setParcelPaymentTime(LocalDateTime parcelPaymentTime) {
		this.parcelPaymentTime = parcelPaymentTime;
	}
	public java.time.LocalDateTime getTransactionDate() {
		return transactionDate;
	}
	public String getTransactionType() {
		return transactionType;
	}
	public java.math.BigDecimal getTransactionAmount() {
		return transactionAmount;
	}
	public String getTransactionStatus() {
		return transactionStatus;
	}
	public void setTransactionDate(java.time.LocalDateTime transactionDate) {
		this.transactionDate = transactionDate;
	}
	public void setTransactionType(String transactionType) {
		this.transactionType = transactionType;
	}
	public void setTransactionAmount(java.math.BigDecimal transactionAmount) {
		this.transactionAmount = transactionAmount;
	}
	public void setTransactionStatus(String transactionStatus) {
		this.transactionStatus = transactionStatus;
	}
	
    // getters and setters
}
