package com.parcelManagement.controller;

import com.parcelManagement.bean.Officer_BookingRequest;
import com.parcelManagement.bean.Officer_BookingResponse;
import com.parcelManagement.service.Officer_BookingService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminBookingController {

    private final Officer_BookingService officerBookingService;

    public AdminBookingController(Officer_BookingService officerBookingService) {
        this.officerBookingService = officerBookingService;
    }

    // Backwards-compatible endpoint used by admin UI
    @PostMapping("/admin-book")
    public Officer_BookingResponse adminBook(@RequestBody Officer_BookingRequest request) {
        return officerBookingService.createBookingAsOfficer(request);
    }
}
