package com.parcelManagement.controller;

import org.springframework.web.bind.annotation.*;

import com.parcelManagement.bean.ChangePasswordRequest;
import java.util.Map;
import com.parcelManagement.bean.Customer_ProfileResponse;
import com.parcelManagement.service.CustomerService;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:4200")
public class CustomerController {
// 
    private final CustomerService service;

    public CustomerController(CustomerService service) {
        this.service = service;
    }

    // ⭐ Customer Profile
    @GetMapping("/{id}/profile")
    public Customer_ProfileResponse getProfile(@PathVariable String id) {
        return service.getCustomerProfile(id);
    }

    // ⭐ Change Password
    @PostMapping("/{id}/change-password")
    public Map<String, String> changePassword(
            @PathVariable String id,
            @RequestBody ChangePasswordRequest req) {

        String msg = service.changePassword(id, req);
        return Map.of("message", msg, "customerId", id);
    }
}
