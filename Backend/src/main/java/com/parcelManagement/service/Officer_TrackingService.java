package com.parcelManagement.service;

import org.springframework.stereotype.Service;

import com.parcelManagement.bean.Officer_TrackingResponse;
import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.repository.Customer_BookingRepository;
@Service
public class Officer_TrackingService {

	    private final Customer_BookingRepository bookingRepository;

	    public Officer_TrackingService(Customer_BookingRepository bookingRepository) {
	        this.bookingRepository = bookingRepository;
	    }

	    public Officer_TrackingResponse trackByBookingId(String bookingId) {

	        Customer_Parcel_Booking booking =
	                bookingRepository.findByBookingId(bookingId);

	        if (booking == null) {
	            throw new RuntimeException("Invalid Booking ID. Please enter a valid ID.");
	        }

	        // Mapping sender (customer) details

	        return new Officer_TrackingResponse(
	                booking.getBookingId(),
	                booking.getSenderName(),// sender name
	                booking.getSenderAddress(),              // sender address
	                booking.getSenderContact(),              // sender mobile
	                booking.getReceiverName(),
	                booking.getReceiverAddress(),
	                booking.getBookingDate(),
	                booking.getParcelStatus()
	        );
	    }
	}

