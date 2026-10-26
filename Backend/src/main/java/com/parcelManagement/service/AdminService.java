package com.parcelManagement.service;

import com.parcelManagement.bean.LoginResponse;
import com.parcelManagement.model.AdminCredential;
import com.parcelManagement.repository.AdminCredentialRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AdminService {

    private final AdminCredentialRepository adminRepo;
    private final PasswordEncoder passwordEncoder;

    public AdminService(AdminCredentialRepository adminRepo, PasswordEncoder passwordEncoder) {
        this.adminRepo = adminRepo;
        this.passwordEncoder = passwordEncoder;
    }

    public AdminCredential createAdmin(String username, String rawPassword) {
        if (adminRepo.existsByUsername(username)) {
            throw new IllegalArgumentException("username already exists");
        }
        String hashed = passwordEncoder.encode(rawPassword);
        AdminCredential a = new AdminCredential(username, hashed);
        return adminRepo.save(a);
    }

    public Optional<AdminCredential> findByUsername(String username) {
        return adminRepo.findByUsername(username);
    }

    public LoginResponse login(String username, String rawPassword) {
        AdminCredential admin = adminRepo.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("Invalid username"));

        if (!passwordEncoder.matches(rawPassword, admin.getPasswordHash())) {
            throw new IllegalArgumentException("Incorrect password");
        }

        return new LoginResponse(true, "Admin login successful", "Welcome, " + admin.getUsername() + "!");
    }
}
