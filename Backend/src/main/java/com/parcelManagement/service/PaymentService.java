package com.parcelManagement.service;

import com.parcelManagement.bean.PaymentRequest;
import com.parcelManagement.bean.PaymentResponse;

public interface PaymentService {
    PaymentResponse pay(PaymentRequest request);
    PaymentResponse get(String paymentId);
    byte[] receiptPdf(String paymentId);
    
}