package com.parcelManagement.service;

import com.parcelManagement.bean.Customer_TrackingResponse;
import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.repository.Customer_BookingRepository;

import jakarta.validation.ValidationException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class TrackingService {

    private final Customer_BookingRepository bookingRepository;

    public TrackingService(Customer_BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public Customer_TrackingResponse track(String bookingId, String inputCustomerId) {

        Optional<Customer_Parcel_Booking> opt =
                bookingRepository.findOneByBookingId(bookingId);

        if (opt.isEmpty()) {
            throw new ValidationException("Invalid Booking ID");
        }

        Customer_Parcel_Booking booking = opt.get();

        // ⭐ SECURITY CHECK: Does the booking belong to this customer?
        if (!booking.getCustomerId().equalsIgnoreCase(inputCustomerId)) {
            throw new ValidationException("Access Denied: Booking does not belong to this customer.");
        }

        // Build response
        Customer_TrackingResponse resp = new Customer_TrackingResponse();
        resp.setBookingId(booking.getBookingId());
        resp.setRecName(booking.getReceiverName());
        resp.setRecAddress(booking.getReceiverAddress());
        resp.setBookingDate(booking.getBookingDate());
        resp.setParcelStatus(booking.getParcelStatus());

        return resp;
    }
}
