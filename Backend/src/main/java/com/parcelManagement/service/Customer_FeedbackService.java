package com.parcelManagement.service;

import java.util.*;

import com.parcelManagement.bean.Customer_feedbackRequest;
import com.parcelManagement.model.Customer_Feedback;

public interface Customer_FeedbackService {

    String addFeedback(Customer_feedbackRequest req);

//    List<Customer_Feedback> getFeedbackByCustomer(String customerId);

	List<Customer_Feedback> getFeedbackByCustomer(String customerId, String bookingId);
}

