package com.parcelManagement.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "officers")
public class Officer {

    @Id
    private String officerId;   // e.g. OFF0001

    private String name;
    private String username;    // login username (unique)
    private String password;    // BCrypt hashed password
    private String contact;
    private String role;        // e.g. ROLE_OFFICER

    // No-arg constructor required by JPA
    public Officer() {}

    public Officer(String officerId, String name, String username, String password, String contact, String role) {
        this.officerId = officerId;
        this.name = name;
        this.username = username;
        this.password = password;
        this.contact = contact;
        this.role = role;
    }

    // getters & setters
    public String getOfficerId() { return officerId; }
    public void setOfficerId(String officerId) { this.officerId = officerId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getContact() { return contact; }
    public void setContact(String contact) { this.contact = contact; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}
