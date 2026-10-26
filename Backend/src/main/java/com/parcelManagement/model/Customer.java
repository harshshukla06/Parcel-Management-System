package com.parcelManagement.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
        name = "Customers",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_customer_id", columnNames = "customerId"),
                @UniqueConstraint(name = "uk_email", columnNames = "email")
        }
)
@Getter
@Setter
//@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Customer {

    // Database Primary Key (internal reference)
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Public Customer ID (Login ID - shown to user)
    @Column(length = 20, nullable = false)
    private String customerId;

    // Name of Customer
    @Column(length = 50, nullable = false)
    private String customerName;

    // Unique Email ID
    @Column(nullable = false)
    private String email;
//    private String password;

    // Country code like +91
    @Column(length = 6, nullable = false)
    private String countryCode;

    // Mobile number (10 digits)
    @Column(length = 15, nullable = false)
    private String mobileNumber;

    // Complete postal address
    @Column(length = 255, nullable = false)
    private String address;

    // Store encrypted password (BCrypt Hash)
    @Column(nullable = false)
    private String passwordHash;
    
    public Customer() {}
	public Customer(String customerId, String customerName, String email, String countryCode,
			String mobileNumber, String address, String passwordHash) {
		super();
	//	this.id = id;
		this.customerId = customerId;
		this.customerName = customerName;
		this.email = email;
		this.countryCode = countryCode;
		this.mobileNumber = mobileNumber;
		this.address = address;
		this.passwordHash = passwordHash;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getCustomerId() {
		return customerId;
	}

	public void setCustomerId(String customerId) {
		this.customerId = customerId;
	}

	public String getCustomerName() {
		return customerName;
	}

	public void setCustomerName(String customerName) {
		this.customerName = customerName;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getCountryCode() {
		return countryCode;
	}

	public void setCountryCode(String countryCode) {
		this.countryCode = countryCode;
	}

	public String getMobileNumber() {
		return mobileNumber;
	}

	public void setMobileNumber(String mobileNumber) {
		this.mobileNumber = mobileNumber;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getPasswordHash() {
		return passwordHash;
	}

	public void setPasswordHash(String passwordHash) {
		this.passwordHash = passwordHash;
	}

	

    // Role Type: CUSTOMER / OFFICER / ADMIN
   // @Enumerated(EnumType.STRING)
  //  @Column(nullable = false)
    //private Role role;
    
}
