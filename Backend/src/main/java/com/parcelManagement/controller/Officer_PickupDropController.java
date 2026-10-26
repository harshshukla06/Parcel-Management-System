package com.parcelManagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.parcelManagement.bean.PickupDropDetails_Response;
import com.parcelManagement.bean.PickupDropUpdate_Request;
import com.parcelManagement.service.Officer_PickupDropService;

@RestController
@RequestMapping("/api/officer/pickup-drop")
public class Officer_PickupDropController {

    private final Officer_PickupDropService service;

    public Officer_PickupDropController(Officer_PickupDropService service) {
        this.service = service;
    }

    // 1️⃣ Fetch booking details
    @GetMapping("/details")
    public ResponseEntity<PickupDropDetails_Response> getDetails(
            @RequestParam String bookingId) {

        return ResponseEntity.ok(service.getPickupDropDetails(bookingId));
    }

    // 2️⃣ Update pickup & drop times
    @PutMapping("/update")
    public ResponseEntity<String> updatePickupDrop(
            @RequestBody PickupDropUpdate_Request req) {

        return ResponseEntity.ok(service.updatePickupDrop(req));
    }
}
