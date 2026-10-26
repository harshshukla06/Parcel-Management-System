package com.parcelManagement.controller;

import com.parcelManagement.bean.AdminLoginRequest;
import com.parcelManagement.bean.LoginResponse;
import com.parcelManagement.service.AdminService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth/admin")
@CrossOrigin
public class AdminAuthController {

    private final AdminService adminService;

    public AdminAuthController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping(value = "/login", consumes = "application/json", produces = "application/json")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody AdminLoginRequest req) {
        return ResponseEntity.ok(adminService.login(req.getUsername(), req.getPassword()));
    }
}
