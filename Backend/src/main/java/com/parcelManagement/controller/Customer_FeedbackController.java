package com.parcelManagement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.parcelManagement.bean.Customer_feedbackRequest;
import com.parcelManagement.model.Customer_Feedback;
import com.parcelManagement.service.Customer_FeedbackService;

@RestController
@RequestMapping("/api/feedback")
public class Customer_FeedbackController {

    @Autowired
    private Customer_FeedbackService service;

    @PostMapping("/add")
    public ResponseEntity<String> addFeedback(@RequestBody Customer_feedbackRequest req) {
        return ResponseEntity.ok(service.addFeedback(req));
    }

    @GetMapping("/{customerId}")
    public ResponseEntity<List<Customer_Feedback>> getFeedbackByCustomer(@PathVariable String customerId,@PathVariable String bookingId) {
        return ResponseEntity.ok(service.getFeedbackByCustomer(customerId,bookingId));
    }
}
