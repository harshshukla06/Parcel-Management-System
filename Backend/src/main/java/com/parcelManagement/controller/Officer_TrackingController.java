package com.parcelManagement.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.parcelManagement.bean.Officer_TrackingResponse;
import com.parcelManagement.service.Officer_TrackingService;

@RestController
@RequestMapping("/api/officer/tracking")
public class Officer_TrackingController {

    private final Officer_TrackingService trackingService;

    public Officer_TrackingController(Officer_TrackingService trackingService) {
        this.trackingService = trackingService;
    }

    // Get tracking details by booking ID
    @GetMapping("/{bookingId}")
    public ResponseEntity<?> getTrackingDetails(@PathVariable String bookingId) {
        try {
            Officer_TrackingResponse response = trackingService.trackByBookingId(bookingId);
            return ResponseEntity.ok(response);
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }
}
