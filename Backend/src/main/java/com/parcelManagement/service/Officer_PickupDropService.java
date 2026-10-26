package com.parcelManagement.service;

import org.springframework.stereotype.Service;

import com.parcelManagement.bean.PickupDropDetails_Response;
import com.parcelManagement.bean.PickupDropUpdate_Request;
import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.repository.Customer_BookingRepository;

@Service
public class Officer_PickupDropService {

    private final Customer_BookingRepository bookingRepository;

    public Officer_PickupDropService(Customer_BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // Fetch booking details by Booking ID
    public PickupDropDetails_Response getPickupDropDetails(String bookingId) {

        Customer_Parcel_Booking booking =
                (Customer_Parcel_Booking) bookingRepository.findByBookingId(bookingId);

        if (booking == null) {
            throw new RuntimeException("Booking ID not found");
        }

        return new PickupDropDetails_Response(
                booking.getBookingId(),
                booking.getSenderName(),
                booking.getSenderAddress(),
                booking.getReceiverName(),
                booking.getReceiverAddress(),
                booking.getBookingDate().toString(),
                booking.getParcelStatus(),
                booking.getParcelPickupTime() != null ? booking.getParcelPickupTime().toString() : "Not Assigned",
                booking.getParcelDropoffTime() != null ? booking.getParcelDropoffTime().toString() : "Not Assigned"
        );
    }

    // Update pickup & drop timings
    public String updatePickupDrop(PickupDropUpdate_Request req) {

    	 Customer_Parcel_Booking booking =
                 (Customer_Parcel_Booking) bookingRepository.findByBookingId(req.getBookingId());

        if (booking == null) {
            throw new RuntimeException("Invalid Booking ID");
        }

        booking.setParcelPickupTime(req.getNewPickupTime());
        booking.setParcelDropoffTime(req.getNewDropoffTime());
        booking.setParcelStatus("Scheduled");  // Status updates to Scheduled

        bookingRepository.save(booking);

        return "Pickup and Drop-Off timings updated successfully!";
    }
}
