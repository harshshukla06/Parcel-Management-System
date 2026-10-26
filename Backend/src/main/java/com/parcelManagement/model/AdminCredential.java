package com.parcelManagement.model;

import jakarta.persistence.*;

@Entity
@Table(name = "admin_credentials", uniqueConstraints = {
        @UniqueConstraint(name = "uk_admin_username", columnNames = "username")
})
public class AdminCredential {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String username;

    @Column(nullable = false)
    private String passwordHash;

    @Column(nullable = false)
    private String role = "ROLE_ADMIN";

    public AdminCredential() {}

    public AdminCredential(String username, String passwordHash) {
        this.username = username;
        this.passwordHash = passwordHash;
        this.role = "ROLE_ADMIN";
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}
