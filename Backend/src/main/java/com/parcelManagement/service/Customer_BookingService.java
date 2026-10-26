package com.parcelManagement.service;

import com.parcelManagement.bean.Customer_ParcelBookingRequest;
import com.parcelManagement.bean.Customer_BookingResponse;

public interface Customer_BookingService {
    Customer_BookingResponse createBooking(Customer_ParcelBookingRequest request);
    String cancelBooking(String bookingId);
    String restoreBooking(String bookingId);

}
