package com.parcelManagement.controller;

import com.parcelManagement.model.Payment;
import com.parcelManagement.repository.CustomerRepository;
import com.parcelManagement.repository.Customer_BookingRepository;
import com.parcelManagement.repository.PaymentRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminDashboardController {

    private final CustomerRepository customerRepository;
    private final Customer_BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;

    public AdminDashboardController(CustomerRepository customerRepository,
                                    Customer_BookingRepository bookingRepository,
                                    PaymentRepository paymentRepository) {
        this.customerRepository = customerRepository;
        this.bookingRepository = bookingRepository;
        this.paymentRepository = paymentRepository;
    }

    @GetMapping("/users/count")
    public Map<String, Long> usersCount() {
        Map<String, Long> resp = new HashMap<>();
        resp.put("count", customerRepository.count());
        return resp;
    }

    @GetMapping("/bookings/count")
    public Map<String, Long> bookingsCount() {
        Map<String, Long> resp = new HashMap<>();
        resp.put("count", bookingRepository.count());
        return resp;
    }

    @GetMapping("/bookings/cancelled/count")
    public Map<String, Long> cancelledBookingsCount() {
        long cancelled = bookingRepository.findAll()
                .stream()
                .filter(b -> b.getParcelStatus() != null && b.getParcelStatus().toLowerCase().contains("cancel"))
                .count();
        Map<String, Long> resp = new HashMap<>();
        resp.put("count", cancelled);
        return resp;
    }

    @GetMapping("/revenue/total")
    public Map<String, BigDecimal> totalRevenue() {
        BigDecimal total = paymentRepository.findAll()
                .stream()
                .map(Payment::getAmount)
                .filter(a -> a != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        Map<String, BigDecimal> resp = new HashMap<>();
        resp.put("totalRevenue", total);
        return resp;
    }
}
