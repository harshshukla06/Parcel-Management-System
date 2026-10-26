package com.parcelManagement.bean;

import java.time.LocalDateTime;

public class OfficerFeedbackResponse {

    private String orderId;
    private String bookingId;
    private String feedbackDescription;
    private int rating;
    private LocalDateTime dateTime;

    public OfficerFeedbackResponse(String orderId,
                                   String feedbackDescription, int rating,
                                   LocalDateTime dateTime) {
        this.orderId = orderId;
        this.feedbackDescription = feedbackDescription;
        this.rating = rating;
        this.dateTime = dateTime;
    }

	public String getOrderId() {
		return orderId;
	}


	public String getFeedbackDescription() {
		return feedbackDescription;
	}

	public int getRating() {
		return rating;
	}

	public LocalDateTime getDateTime() {
		return dateTime;
	}

	public void setOrderId(String orderId) {
		this.orderId = orderId;
	}


	public void setFeedbackDescription(String feedbackDescription) {
		this.feedbackDescription = feedbackDescription;
	}

	public void setRating(int rating) {
		this.rating = rating;
	}

	public void setDateTime(LocalDateTime dateTime) {
		this.dateTime = dateTime;
	}

	/**
	 * @return the customerId
	 */
	public String getbookingId() {
		return bookingId;
	}

	/**
	 * @param customerId the customerId to set
	 */
	public void setbookingId(String bookingId) {
		this.bookingId = bookingId;
	}

    
}
