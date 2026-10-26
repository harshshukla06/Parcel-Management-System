package com.parcelManagement.service;

import com.parcelManagement.bean.ChangePasswordRequest;
import com.parcelManagement.bean.Customer_ProfileResponse;
import com.parcelManagement.bean.LoginRequest;
import com.parcelManagement.bean.LoginResponse;
import com.parcelManagement.bean.RegisterRequest;
import com.parcelManagement.bean.RegistrationAck;
import com.parcelManagement.model.Customer;
import com.parcelManagement.repository.CustomerRepository;
import jakarta.validation.ValidationException;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.nio.charset.StandardCharsets;
import java.util.Base64;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;
    private final Logger logger = LoggerFactory.getLogger(CustomerService.class);

    @Autowired
    public CustomerService(CustomerRepository customerRepository, PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public boolean existsByCustomerId(String customerId) {
        return customerRepository.existsByCustomerId(customerId);
    }

    public RegistrationAck register(RegisterRequest req) {

        if (!req.getPassword().equals(req.getConfirmPassword())) {
            throw new ValidationException("Password and Confirm Password must match");
        }

        // Normalize email and mobile for comparison
        String emailNorm = req.getEmail() == null ? "" : req.getEmail().trim().toLowerCase();
        String mobileNorm = req.getMobileNumber() == null ? "" : req.getMobileNumber().trim();

        // Prevent duplicate registrations by email or mobile
        if (!emailNorm.isEmpty() && customerRepository.existsByEmailIgnoreCase(emailNorm)) {
            throw new ValidationException("Email already registered");
        }

        if (!mobileNorm.isEmpty() && customerRepository.existsByMobileNumber(mobileNorm)) {
            throw new ValidationException("Mobile number already registered");
        }

        String publicId;
        do {
            publicId = generateCustomerId();
        } while (customerRepository.existsByCustomerId(publicId));

        Customer c = new Customer(publicId, req.getCustomerName(),
            emailNorm, req.getCountryCode(), mobileNorm,
            req.getAddress(), passwordEncoder.encode(req.getPassword()));

        customerRepository.save(c);

        return new RegistrationAck(true, "Customer Registration Successful.",
                c.getCustomerId(), c.getCustomerName(), c.getEmail());
    }

    private String generateCustomerId() {
        return "CUST" + (int) (Math.random() * 90000 + 10000);
    }
 
    public LoginResponse login(LoginRequest req) {

        Customer c = customerRepository.findByCustomerId(req.getCustomerId())
                .orElseThrow(() -> new ValidationException("Invalid Customer ID"));

        if (!passwordEncoder.matches(req.getPassword(), c.getPasswordHash())) {
            throw new ValidationException("Incorrect Password");
        }

        return new LoginResponse(true, "Login Successful", "Welcome, " + c.getCustomerName() + "!");
    }
    public Customer_ProfileResponse getCustomerProfile(String id) {
        Customer c = customerRepository.findByCustomerId(id)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        Customer_ProfileResponse response = new Customer_ProfileResponse();
        BeanUtils.copyProperties(c, response);
        return response;
    }

    // ⭐ Change password
//    public String changePassword(String id, ChangePasswordRequest req) {
//        Customer c = customerRepository.findByCustomerId(id)
//                .orElseThrow(() -> new RuntimeException("Customer Not Found"));
//
//        if (!c.getPasswordHash().equals(req.getOldP())) {
//            return "Old password is incorrect";
//        }
//
//        c.setPasswordHash(req.getNewP());
//        customerRepository.save(c);
//
//        return "Password updated successfully";
//    }
    
    public String changePassword(String id, ChangePasswordRequest req) {

        Customer c = customerRepository.findByCustomerId(id)
                .orElseThrow(() -> new RuntimeException("Customer Not Found"));

        // Defensive: trim incoming values to avoid accidental whitespace mismatches
        String suppliedOld = req.getOldP() == null ? "" : req.getOldP().trim();

        // Additional dev-only diagnostics: log Base64 and edge characters to reveal hidden whitespace/encoding
        String suppliedOldB64 = Base64.getEncoder().encodeToString(suppliedOld.getBytes(StandardCharsets.UTF_8));
        String firstChar = suppliedOld.isEmpty() ? "" : String.valueOf(suppliedOld.charAt(0));
        String lastChar = suppliedOld.isEmpty() ? "" : String.valueOf(suppliedOld.charAt(suppliedOld.length() - 1));
        logger.info("changePasswordDebug: id={} suppliedOldB64={} first='{}' last='{}' length={}",
            id, suppliedOldB64, firstChar, lastChar, suppliedOld.length());

        // ⭐ Step 1: Check old password
        boolean isMatch = passwordEncoder.matches(suppliedOld, c.getPasswordHash());

        // Log debug info to help diagnose repeated incorrect-old-password reports (do NOT enable in production)
        logger.info("changePassword: id={} suppliedOldLength={} storedHashPrefix={} match={}",
                id,
                suppliedOld.length(),
                (c.getPasswordHash() == null ? "null" : c.getPasswordHash().substring(0, Math.max(8, c.getPasswordHash().length()))),
                isMatch);

        if (!isMatch) {
            return "Old password is incorrect";
        }

        // ⭐ Step 2: Encode new password  
        String newHashedPassword = passwordEncoder.encode(req.getNewP());
        c.setPasswordHash(newHashedPassword);

        customerRepository.save(c);

        return "Password updated successfully";
    }

}
