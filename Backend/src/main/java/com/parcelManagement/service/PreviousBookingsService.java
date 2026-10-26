package com.parcelManagement.service;

import com.parcelManagement.bean.PreviousBookingsResponse;
import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.repository.Customer_BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PreviousBookingsService {

    @Autowired
    private Customer_BookingRepository bookingRepo;

    public List<PreviousBookingsResponse> getPreviousBookings(String customerId, String bookingId, String bookingDate, String status) {
        List<Customer_Parcel_Booking> bookings = bookingRepo.findAllByCustomerId(customerId);

        return bookings.stream()
            .filter(b -> bookingId == null || bookingId.isBlank() || b.getBookingId().contains(bookingId))
            .filter(b -> bookingDate == null || bookingDate.isBlank() || b.getBookingDate().equals(bookingDate))
            .filter(b -> status == null || status.isBlank() || b.getParcelStatus().equalsIgnoreCase(status))
            .map(b -> {
                PreviousBookingsResponse resp = new PreviousBookingsResponse();
                resp.setCustomerId(b.getCustomerId());
                resp.setBookingId(b.getBookingId());
                resp.setBookingDate(b.getBookingDate());
                resp.setRecName(b.getReceiverName());
                resp.setRecAddress(b.getReceiverAddress());
                resp.setAmount(b.getParcelServiceCost());
                resp.setStatus(b.getParcelStatus());
                return resp;
            }).collect(Collectors.toList());
    }
}
