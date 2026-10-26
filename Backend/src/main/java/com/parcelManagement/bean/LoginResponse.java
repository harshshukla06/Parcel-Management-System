package com.parcelManagement.bean;

import io.swagger.v3.oas.annotations.media.Schema;

public class LoginResponse {

    @Schema(example = "true")
    private boolean success;
    @Schema(example = "Login Successful")
    private String message;
    private String greeting;


    // ✅ Constructor used in service
    public LoginResponse(boolean success, String message, String greeting) {
        this.success = success;
        this.message = message;
        this.greeting = greeting;
    }

    // ✅ Getters required for JSON serialization
    public boolean isSuccess() {
        return success;
    }

    public String getMessage() {
        return message;
    }

    public String getGreeting() {
        return greeting;
    }
}
