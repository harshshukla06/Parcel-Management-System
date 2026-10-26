package com.parcelManagement.service;

import com.parcelManagement.model.Officer;
import com.parcelManagement.repository.OfficerRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class Officer_Service {

    private final OfficerRepository officerRepository;
    private final PasswordEncoder passwordEncoder;

    public Officer_Service(OfficerRepository officerRepository,
                          PasswordEncoder passwordEncoder) {
        this.officerRepository = officerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Officer createOfficer(String officerId, String name, String username, String rawPassword, String contact) {
        if (officerRepository.existsByUsername(username)) {
            throw new IllegalArgumentException("username already exists");
        }
        String hashed = passwordEncoder.encode(rawPassword);
        Officer off = new Officer(officerId, name, username, hashed, contact, "ROLE_OFFICER");
        return officerRepository.save(off);
    }

    public Optional<Officer> findByUsername(String username) {
        return officerRepository.findByUsername(username);
    }

    public Optional<Officer> findById(String officerId) {
        return officerRepository.findById(officerId);
    }
}
