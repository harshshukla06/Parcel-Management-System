package com.parcelManagement.controller;

import com.parcelManagement.bean.PreviousBookingsResponse;
import com.parcelManagement.service.PreviousBookingsService;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class PreviousBookingsController {

    @Autowired
    private PreviousBookingsService previousBookingsService;

    @GetMapping("/previous-bookings/{customerId}")
    public List<PreviousBookingsResponse> getPreviousBookings(
            @PathVariable String customerId,
            @RequestParam(required = false) String bookingId,
            @RequestParam(required = false) String bookingDate,
            @RequestParam(required = false) String status) {
        return previousBookingsService.getPreviousBookings(customerId, bookingId, bookingDate, status);
    }
}
