package com.parcelManagement.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.parcelManagement.bean.UpdateStatusRequest;
import com.parcelManagement.service.DeliveryStatusService;

@RestController
@RequestMapping("/api/officer/delivery")
public class DeliveryStatusController {

    @Autowired
    private DeliveryStatusService service;

    @GetMapping("/{bookingId}")
    public ResponseEntity<?> getBooking(@PathVariable String bookingId) {
        return ResponseEntity.ok(service.getBookingById(bookingId));
    }

    @PutMapping("/{bookingId}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable String bookingId,
            @RequestBody UpdateStatusRequest request
    ) {
        String newStatus = request.getStatus();

        String result = service.updateStatus(bookingId, newStatus);
        return ResponseEntity.ok(result);
    }
}
