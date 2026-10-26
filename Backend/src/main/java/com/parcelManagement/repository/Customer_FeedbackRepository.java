package com.parcelManagement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.parcelManagement.model.Customer_Feedback;

public interface Customer_FeedbackRepository extends JpaRepository<Customer_Feedback, String> {

    // Fetch all feedback submitted by a customer
    List<Customer_Feedback> findByCustomerIdAndBookingId(String customerId,String bookingId);

    // Check if feedback already exists for this booking
    boolean existsByBookingId(String bookingId);
}
