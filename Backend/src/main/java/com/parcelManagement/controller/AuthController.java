package com.parcelManagement.controller;

import com.parcelManagement.bean.LoginRequest;
import com.parcelManagement.bean.LoginResponse;
import com.parcelManagement.bean.RegisterRequest;
import com.parcelManagement.bean.RegistrationAck;
import com.parcelManagement.model.Officer;
import com.parcelManagement.service.CustomerService;
import com.parcelManagement.service.Officer_Service;

import jakarta.validation.Valid;
//imports lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final CustomerService customerService;

    @Autowired
    public AuthController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @PostMapping(value = "/register", consumes = "application/json", produces = "application/json")
    public ResponseEntity<RegistrationAck> register(@Valid @RequestBody RegisterRequest request) {
    	return ResponseEntity.ok(customerService.register(request));
    }

    @PostMapping(value = "/login", consumes = "application/json", produces = "application/json")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(customerService.login(request));
    }
//    @PostMapping("/Officer_login")
//    public ResponseEntity<?> officerLogin(@RequestParam String username,
//                                          @RequestParam String password) {
//        try {
//            Officer officer = Officer_Service.findByUsername(username)
//                    .orElseThrow(() -> new RuntimeException("Invalid username"));
//
//            // Password check
//            if (!Officer_Service.checkPassword(officer, password)) {
//                return ResponseEntity.status(401).body("Invalid password");
//            }
//
//            return ResponseEntity.ok("Login success");
//        } catch (Exception e) {
//            return ResponseEntity.status(400).body("Login failed: " + e.getMessage());
//        }
//    }

    
}
