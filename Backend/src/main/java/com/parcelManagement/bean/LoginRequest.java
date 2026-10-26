package com.parcelManagement.bean;

import jakarta.validation.constraints.NotBlank;

public class LoginRequest {

    @NotBlank(message = "Customer ID is required")
    private String customerId;   // The public customer ID (ex: CUST12345)

    @NotBlank(message = "Password is required")
    private String password;     // Plain password entered by user


    // ✅ No-Arg Constructor (Needed for JSON Deserialization)
    public LoginRequest() {
    }

    // ✅ All-Args Constructor (Optional, useful for testing)
    public LoginRequest(String customerId, String password) {
        this.customerId = customerId;
        this.password = password;
    }

    // ✅ Getters and Setters (Required for JSON Binding)
    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
