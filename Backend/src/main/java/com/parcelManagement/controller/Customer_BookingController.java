package com.parcelManagement.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import com.parcelManagement.service.Customer_BookingService;
import com.parcelManagement.bean.Customer_ParcelBookingRequest;
import com.parcelManagement.bean.Customer_BookingResponse;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin
public class Customer_BookingController {
    @Autowired
    private Customer_BookingService bookingService;

    @PostMapping
    public ResponseEntity<Customer_BookingResponse> createBooking(@RequestBody Customer_ParcelBookingRequest request) {
        Customer_BookingResponse response = bookingService.createBooking(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    @PutMapping("/cancel/{bookingId}")
    public ResponseEntity<String> cancelBooking(@PathVariable String bookingId) {
        String response = bookingService.cancelBooking(bookingId);

        if (response.startsWith("Booking cancelled")) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

    @PutMapping("/restore/{bookingId}")
    public ResponseEntity<String> restoreBooking(@PathVariable String bookingId) {
        String response = bookingService.restoreBooking(bookingId);

        if (response.startsWith("Booking restored")) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

}
