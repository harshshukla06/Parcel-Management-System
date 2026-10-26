package com.parcelManagement.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "payments")
public class Payment {

    @Id
    @Column(name="payment_id", nullable=false, updatable=false)
    private String paymentId = UUID.randomUUID().toString();

    @Column(name="transaction_id", nullable=false, unique=true)
    private String transactionId = UUID.randomUUID().toString();

    @Column(name="transaction_date", nullable=false)
    private LocalDateTime transactionDate = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    @Column(name="transaction_type", nullable=false)
    private TransactionType transactionType = TransactionType.DEBIT;

    @Enumerated(EnumType.STRING)
    @Column(name="payment_status", nullable=false)
    private PaymentStatus status = PaymentStatus.PENDING;

    @Enumerated(EnumType.STRING)
    @Column(name="payment_method", nullable=false)
    private PaymentMethod method = PaymentMethod.ONLINE;

    @Column(nullable=false, precision=19, scale=2)
    private BigDecimal amount;

    private String cardLast4;
    private String cardholderName;

    @Column(name="booking_id", nullable=false)
    private String bookingId;

    private String failureReason;

    public Payment() {}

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

	public PaymentStatus getStatus() {
		return status;
	}

	public PaymentMethod getMethod() {
		return method;
	}

	public BigDecimal getAmount() {
		return amount;
	}

	public String getCardLast4() {
		return cardLast4;
	}

	public String getCardholderName() {
		return cardholderName;
	}

	public String getBookingId() {
		return bookingId;
	}

	public String getFailureReason() {
		return failureReason;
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

	public void setStatus(PaymentStatus status) {
		this.status = status;
	}

	public void setMethod(PaymentMethod method) {
		this.method = method;
	}

	public void setAmount(BigDecimal amount) {
		this.amount = amount;
	}

	public void setCardLast4(String cardLast4) {
		this.cardLast4 = cardLast4;
	}

	public void setCardholderName(String cardholderName) {
		this.cardholderName = cardholderName;
	}

	public void setBookingId(String String) {
		this.bookingId = String;
	}

	public void setFailureReason(String failureReason) {
		this.failureReason = failureReason;
	}
    
    
    // getters & setters...
    // (Generate all)
}