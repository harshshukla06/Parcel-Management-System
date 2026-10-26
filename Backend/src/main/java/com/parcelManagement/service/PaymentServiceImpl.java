package com.parcelManagement.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.parcelManagement.bean.PaymentRequest;
import com.parcelManagement.bean.PaymentResponse;
import com.parcelManagement.model.*;
import com.parcelManagement.repository.PaymentRepository;
import com.parcelManagement.repository.Customer_BookingRepository;

import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;

import java.io.ByteArrayOutputStream;

@Service
@Transactional
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepo;
    private final Customer_BookingRepository bookingRepo;

    public PaymentServiceImpl(PaymentRepository paymentRepo, Customer_BookingRepository bookingRepo) {
        this.paymentRepo = paymentRepo;
        this.bookingRepo = bookingRepo;
    }

    @Override
    public PaymentResponse pay(PaymentRequest req) {
        Customer_Parcel_Booking booking = bookingRepo.findById(req.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking ID not found"));

        BigDecimal amount = req.getAmount();
        if (amount == null || amount.signum() <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }

        Payment payment = new Payment();
        payment.setBookingId(req.getBookingId());
        payment.setAmount(amount);
        payment.setCardholderName(req.getCardholderName());
        payment.setMethod(req.getMethod());
        payment.setTransactionType(TransactionType.DEBIT);
        payment.setTransactionDate(LocalDateTime.now());

        if (req.getMethod() == PaymentMethod.OFFICE) {
            if (!"OFFICER".equalsIgnoreCase(String.valueOf(req.getInitiatedBy()))) {
                throw new IllegalStateException("Office payments must be initiated by an officer");
            }
            payment.setStatus(PaymentStatus.SUCCESS);
        } else {
            String digits = req.getCardNumber().replaceAll("\\s+", "");
            payment.setCardLast4(digits.substring(digits.length() - 4));
            payment.setStatus(PaymentStatus.SUCCESS); // Simulate gateway success
        }

        if (payment.getStatus() == PaymentStatus.SUCCESS) {
            try {
            	booking.setParcelStatus("Paid");
               // booking.setStatus("PAID");  // Make sure 'status' exists in entity
                bookingRepo.save(booking);
            } catch (Exception e) {
                e.printStackTrace(); // Log error
            }
        }

        paymentRepo.save(payment);

        PaymentResponse resp = new PaymentResponse();
        resp.setPaymentId(payment.getPaymentId());
        resp.setTransactionId(payment.getTransactionId());
        resp.setTransactionDate(payment.getTransactionDate());
        resp.setTransactionType(payment.getTransactionType());
        resp.setBookingId(payment.getBookingId());
        resp.setTransactionAmount(payment.getAmount());
        resp.setTransactionStatus(payment.getStatus());
        resp.setMessage(payment.getStatus() == PaymentStatus.SUCCESS ? "Payment successful" : "Payment failed");
        return resp;
    }

    @Override
    @Transactional(readOnly = true)
    public PaymentResponse get(String paymentId) {
        Payment p = paymentRepo.findById(paymentId)
                .orElseThrow(() -> new RuntimeException("Payment not found"));
        PaymentResponse r = new PaymentResponse();
        r.setPaymentId(p.getPaymentId());
        r.setTransactionId(p.getTransactionId());
        r.setTransactionDate(p.getTransactionDate());
        r.setTransactionType(p.getTransactionType());
        r.setBookingId(p.getBookingId());
        r.setTransactionAmount(p.getAmount());
        r.setTransactionStatus(p.getStatus());
        r.setMessage(p.getFailureReason());
        return r;
    }

    @Override
    @Transactional(readOnly = true)
    public byte[] receiptPdf(String paymentId) {
        try {
            Payment p = paymentRepo.findById(paymentId)
                    .orElseThrow(() -> new RuntimeException("Payment not found"));
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            Document doc = new Document();
            PdfWriter.getInstance(doc, baos);
            doc.open();
            doc.add(new Paragraph("Parcel Management - Payment Receipt"));
            doc.add(new Paragraph(" "));
            doc.add(new Paragraph("Payment Id: " + p.getPaymentId()));
            doc.add(new Paragraph("Transaction Id: " + p.getTransactionId()));
            doc.add(new Paragraph("Transaction Date: " + p.getTransactionDate()));
            doc.add(new Paragraph("Transaction Type: " + p.getTransactionType()));
            doc.add(new Paragraph("Booking Id: " + p.getBookingId()));
            doc.add(new Paragraph("Amount: " + p.getAmount()));
            doc.add(new Paragraph("Status: " + p.getStatus()));
            if (p.getCardLast4() != null)
                doc.add(new Paragraph("Card: **** **** **** " + p.getCardLast4()));
            doc.close();
            return baos.toByteArray();
        } catch (DocumentException e) {
            throw new RuntimeException("PDF generation failed", e);
        }
    }
}
