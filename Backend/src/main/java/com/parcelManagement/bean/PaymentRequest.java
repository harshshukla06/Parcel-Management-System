package com.parcelManagement.bean;

import java.math.BigDecimal;
import jakarta.validation.constraints.*;

import com.parcelManagement.model.PaymentMethod;
import com.parcelManagement.validation.CardNumberValid;
import com.parcelManagement.validation.CvvValid;
import com.parcelManagement.validation.ExpiryValid;

public class PaymentRequest {

    @NotNull private String bookingId;

    @NotNull @DecimalMin(value="0.0", inclusive=false)
    private BigDecimal amount;

    @NotNull private PaymentMethod method; // ONLINE / OFFICE

    // Card fields required when ONLINE
    @CardNumberValid private String cardNumber;
    @ExpiryValid private String expiry;     // MM/YY or MM/YYYY
    @CvvValid private String cvv;           // 3 or 4
    @NotBlank private String cardholderName;

    // "CUSTOMER" or "OFFICER" - used for office rule
    private String initiatedBy;

	public String getBookingId() {
		return bookingId;
	}

	public BigDecimal getAmount() {
		return amount;
	}

	public PaymentMethod getMethod() {
		return method;
	}

	public String getCardNumber() {
		return cardNumber;
	}

	public String getExpiry() {
		return expiry;
	}

	public String getCvv() {
		return cvv;
	}

	public String getCardholderName() {
		return cardholderName;
	}

	public String getInitiatedBy() {
		return initiatedBy;
	}

	public void setBookingId(String bookingId) {
		this.bookingId = bookingId;
	}

	public void setAmount(BigDecimal amount) {
		this.amount = amount;
	}

	public void setMethod(PaymentMethod method) {
		this.method = method;
	}

	public void setCardNumber(String cardNumber) {
		this.cardNumber = cardNumber;
	}

	public void setExpiry(String expiry) {
		this.expiry = expiry;
	}

	public void setCvv(String cvv) {
		this.cvv = cvv;
	}

	public void setCardholderName(String cardholderName) {
		this.cardholderName = cardholderName;
	}

	public void setInitiatedBy(String initiatedBy) {
		this.initiatedBy = initiatedBy;
	}

    // getters/setters...
    
}