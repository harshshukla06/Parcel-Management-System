package com.parcelManagement.bean;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import com.parcelManagement.model.PaymentStatus;
import com.parcelManagement.model.TransactionType;

public class PaymentResponse {
    private String paymentId;
    private String transactionId;
    private LocalDateTime transactionDate;
    private TransactionType transactionType;
    private String bookingId;
    private BigDecimal transactionAmount;
    private PaymentStatus transactionStatus;
    private String message;
    // getters/setters...
	public String getPaymentId() {
		return paymentId;
	}
	public String getTransactionId() {
		return transactionId;
	}
	public LocalDateTime getTransactionDate() {
		return transactionDate;
	}
	public TransactionType getTransactionType() {
		return transactionType;
	}
	public String getBookingId() {
		return bookingId;
	}
	public BigDecimal getTransactionAmount() {
		return transactionAmount;
	}
	public PaymentStatus getTransactionStatus() {
		return transactionStatus;
	}
	public String getMessage() {
		return message;
	}
	public void setPaymentId(String paymentId) {
		this.paymentId = paymentId;
	}
	public void setTransactionId(String transactionId) {
		this.transactionId = transactionId;
	}
	public void setTransactionDate(LocalDateTime transactionDate) {
		this.transactionDate = transactionDate;
	}
	public void setTransactionType(TransactionType transactionType) {
		this.transactionType = transactionType;
	}
	public void setBookingId(String string) {
		this.bookingId = string;
	}
	public void setTransactionAmount(BigDecimal transactionAmount) {
		this.transactionAmount = transactionAmount;
	}
	public void setTransactionStatus(PaymentStatus transactionStatus) {
		this.transactionStatus = transactionStatus;
	}
	public void setMessage(String message) {
		this.message = message;
	}
    
}