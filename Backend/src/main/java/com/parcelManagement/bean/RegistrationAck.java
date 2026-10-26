package com.parcelManagement.bean;

import io.swagger.v3.oas.annotations.media.Schema;

public class RegistrationAck {

    @Schema(example = "true")
    private boolean success;     // registration status

    @Schema(example = "Customer Registration Successful.")
    private String message;      // response message

    @Schema(example = "CUST12345")
    private String customerId;   // generated public customer ID

    @Schema(example = "Neha")
    private String customerName; // name of the registered user

    @Schema(example = "neha@gmail.com")
    private String email;        // email of the registered user


    // ✅ Constructor used in service
    public RegistrationAck(boolean success, String message,
                           String customerId, String customerName, String email) {
        this.success = success;
        this.message = message;
        this.customerId = customerId;
        this.customerName = customerName;
        this.email = email;
    }

    // ✅ Getters — required for JSON serialization
    public boolean isSuccess() {
        return success;
    }

    public String getMessage() {
        return message;
    }

    public String getCustomerId() {
        return customerId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getEmail() {
        return email;
    }

    // (❌ No setters needed — this class is a response DTO)
}
