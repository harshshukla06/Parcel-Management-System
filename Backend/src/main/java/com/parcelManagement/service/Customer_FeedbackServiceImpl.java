package com.parcelManagement.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.parcelManagement.bean.Customer_feedbackRequest;
import com.parcelManagement.model.Customer_Feedback;
import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.repository.Customer_BookingRepository;
import com.parcelManagement.repository.Customer_FeedbackRepository;

@Service
public class Customer_FeedbackServiceImpl implements Customer_FeedbackService {

    @Autowired
    private Customer_FeedbackRepository feedbackRepo;

    @Autowired
    private Customer_BookingRepository bookingRepo;
    

    // ADD FEEDBACK
    @Override
    public String addFeedback(Customer_feedbackRequest req) {

        // Validate booking ID
        Customer_Parcel_Booking booking = bookingRepo.findById(req.getBookingId())
                .orElseThrow(() -> new RuntimeException("Invalid Booking ID"));

        // Only delivered bookings can have feedback
        if (!booking.getParcelStatus().equalsIgnoreCase("Delivered")) {
            throw new RuntimeException("Feedback only allowed for delivered parcels");
        }

        // Prevent duplicate feedback for same booking
        if (feedbackRepo.existsByBookingId(req.getBookingId())) {
            throw new RuntimeException("Feedback already submitted for this booking");
        }

        // Map request → entity
        Customer_Feedback fb = new Customer_Feedback();
        fb.setBookingId(req.getBookingId());
        fb.setCustomerId(req.getCustomerId());
        fb.setRating(req.getRating());
        fb.setFeedbackDesc(req.getFeedbackDesc());
        

        
        
        // Save to DB
        feedbackRepo.save(fb);

        return "Feedback submitted successfully";
    }

    // GET FEEDBACK BY CUSTOMER
    @Override
    public List<Customer_Feedback> getFeedbackByCustomer(String customerId,String bookingId) {
        return feedbackRepo.findByCustomerIdAndBookingId(customerId,bookingId);
    }
}
