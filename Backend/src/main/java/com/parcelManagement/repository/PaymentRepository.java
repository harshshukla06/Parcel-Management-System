package com.parcelManagement.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.parcelManagement.model.Payment;

public interface PaymentRepository extends JpaRepository<Payment, String> {
	Payment findTopByBookingIdOrderByTransactionDateDesc(String bookingId);
	Optional<Payment> findByBookingId(String bookingId);
}