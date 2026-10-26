package com.parcelManagement.controller;


import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.parcelManagement.bean.Officer_AllBookingsResponse;
import com.parcelManagement.service.Officer_AllBookingsService;

@RestController
@RequestMapping("/api/officer/bookings")
public class Officer_AllBookingsController {

    private final Officer_AllBookingsService service;

    public Officer_AllBookingsController(Officer_AllBookingsService service) {
        this.service = service;
    }

    @GetMapping("/all")
    public ResponseEntity<Page<Officer_AllBookingsResponse>> getAllBookings(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(service.getAllBookings(page, size));
    }
}
