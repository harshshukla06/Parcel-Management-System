package com.parcelManagement.service;

import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

import com.parcelManagement.bean.Officer_AllBookingsResponse;
import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.repository.Customer_BookingRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class Officer_AllBookingsService {

    private final Customer_BookingRepository bookingRepository;

    public Officer_AllBookingsService(Customer_BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public Page<Officer_AllBookingsResponse> getAllBookings(int page, int size) {

        Pageable pageable = PageRequest.of(
                page,
                size,
                Sort.by("bookingDate").descending()
        );

        Page<Customer_Parcel_Booking> bookingsPage = bookingRepository.findAll(pageable);

        // Convert entity → response DTO
        List<Officer_AllBookingsResponse> mapped =
                bookingsPage.getContent().stream()
                        .map(b -> new Officer_AllBookingsResponse(
                                b.getCustomerId(),
                                b.getSenderName(),
                                b.getBookingId(),
                                b.getBookingDate(),
                                b.getReceiverName(),
                                b.getReceiverAddress(),
                                b.getParcelServiceCost(),
                                b.getParcelStatus()
                        ))
                        .collect(Collectors.toList());

        return new PageImpl<>(mapped, pageable, bookingsPage.getTotalElements());
    }
}
