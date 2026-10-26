package com.parcelManagement.controller;

import com.parcelManagement.bean.Customer_TrackingResponse;
import com.parcelManagement.service.TrackingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class Customer_TrackingController {

    @Autowired
    private TrackingService trackingService;

    @GetMapping("/booking/{bookingId}/{customerId}")
    public ResponseEntity<?> trackBooking(@PathVariable String bookingId,
                                          @PathVariable String customerId) {
        try {
            Customer_TrackingResponse resp = trackingService.track(bookingId, customerId);
            return ResponseEntity.ok(resp);
        } catch (Exception e) {
            return ResponseEntity.status(404).body("Booking not found: " + e.getMessage());
        }
    }

}
