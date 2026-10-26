package com.parcelManagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.parcelManagement.bean.Officer_BookingRequest;
import com.parcelManagement.bean.Officer_BookingResponse;
import com.parcelManagement.bean.Officer_CancelResponse;
import com.parcelManagement.model.Customer;
import com.parcelManagement.repository.CustomerRepository;
import com.parcelManagement.service.Officer_BookingService;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/officer")
public class Officer_BookingController {

	    private final Officer_BookingService officerBookingService;
	    private final CustomerRepository customerRepository;

	    public Officer_BookingController(Officer_BookingService  officerBookingService,
	                                    CustomerRepository customerRepository) {
	        this.officerBookingService = officerBookingService;
	        this.customerRepository = customerRepository;
	    }

	    // ✅ 1. OFFICER PREFILL – Fetch customer details using STRING ID
	    @GetMapping("/customer-info")
	    public ResponseEntity<?> getCustomerDetails(@RequestParam String customerId) {

	        Customer customer = customerRepository.findByCustomerId(customerId)
	                .orElseThrow(() -> new RuntimeException("Customer not found with ID: " + customerId));

	        return ResponseEntity.ok(customer);
	    }

	    // ✅ 2. OFFICER BOOKS PARCEL FOR CUSTOMER
	    @PostMapping("/book")
	    public ResponseEntity<Officer_BookingResponse> officerBookParcel(@RequestBody Officer_BookingRequest request) {

	    	Officer_BookingResponse response = officerBookingService.createBookingAsOfficer(request);

	        return ResponseEntity.ok(response);
	    }
	    
	    @PutMapping("/cancel")
	    public ResponseEntity<Officer_CancelResponse> cancelBooking(
	            @RequestParam(required = false) String bookingId,
	            @RequestParam(required = false) String customerId,
	            @RequestParam(required = false) String username) {

	        Officer_CancelResponse resp =
	                officerBookingService.cancelBookingAsOfficer(bookingId, customerId, username);

	        if (resp.isSuccess()) {
	            return ResponseEntity.ok(resp);
	        }
	        return ResponseEntity.badRequest().body(resp);
	    }

	    // ✅ 3. OFFICER CONFIRMS OFFLINE PAYMENT (status changes Assigned → Booked)
//	    @PostMapping("/confirm-payment")
//	    public ResponseEntity<?> confirmPayment(
//	            @RequestParam String bookingCode,
//	            @RequestParam String paymentId,
//	            @RequestParam String transactionId) {
//
//	        officerBookingService.confirmPayment(bookingCode, paymentId, transactionId);
//
//	        return ResponseEntity.ok(
//	                "Payment confirmed successfully for BookingCode: " + bookingCode
//	        );
//	    }
	}
