package com.parcelManagement.service;


import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.parcelManagement.bean.Officer_BookingRequest;
import com.parcelManagement.bean.Officer_BookingResponse;
import com.parcelManagement.bean.Officer_CancelResponse;
import com.parcelManagement.model.Customer;
import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.repository.CustomerRepository;
import com.parcelManagement.repository.Customer_BookingRepository;


@Service
public class Officer_BookingService {
	@Autowired
    private  final Customer_BookingRepository bookingRepository;
    private  final CustomerRepository customerRepository;

    public Officer_BookingService(Customer_BookingRepository bookingRepository,
    		CustomerRepository customerRepository) {
        this.bookingRepository = bookingRepository;
        this.customerRepository = customerRepository;
   }
    private double calculateCost(Officer_BookingRequest req) {

    	double base = 50;
        double perGram = 0.02 * req.getParcelWeightInGram();
        double delivery = switch (req.getParcelDeliveryType()) {
            case "express" -> 80;
            case "sameday" -> 150;
            default -> 30;
        };
        double packing = "Premium".equalsIgnoreCase(req.getParcelPackingPreference()) ? 30 : 10;
        return Math.round(((base + perGram + delivery + packing ) * 1.05) * 100.0) / 100.0 ;
    }

    // =========================================================
    //  ★ Generate Booking Code → BOOK0001, BOOK0002, BOOK0003...
    // =========================================================
//    private String generateBookingCode() {
//
//        Booking last = bookingRepository.findTopByOrderByIdDesc();
//
//        int next = 1;
//
//        if (last != null && last.getBookingCode() != null) {
//            String numberPart = last.getBookingCode().replace("BOOK", "");
//            try {
//                next = Integer.parseInt(numberPart) + 1;
//            } catch (Exception ignored) {
//            }
//        }
//
//        return String.format("BOOK%04d", next);
//    }
    

    // =========================================================
    //  ★ Officer creates a booking on behalf of customer
    // =========================================================
    public Officer_BookingResponse createBookingAsOfficer(Officer_BookingRequest req) {

        // Validate Customer (STRING ID)
        Customer customer = customerRepository.findByCustomerId(req.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found with ID: " + req.getCustomerId()));
        Customer_Parcel_Booking b = new Customer_Parcel_Booking();
        //Officer_BookingRequest b = new Officer_BookingRequest();
        String bookingId = "Bk" + (int)(Math.random() * 900000 + 100000);
        b.setBookingId(bookingId);
        b.setCustomerId(req.getCustomerId());
        b.setBookingDate(java.time.LocalDate.now().toString());
        
        // Receiver information
        b.setSenderName(req.getSenderName());
        b.setSenderAddress(req.getSenderAddress());
        b.setSenderContact(req.getSenderMobile());
        b.setReceiverName(req.getReceiverName());
        b.setReceiverAddress(req.getReceiverAddress());
        b.setReceiverPin(req.getReceiverPin());
        b.setReceiverMobile(req.getReceiverMobile());

        b.setParcelWeightInGram(req.getParcelWeightInGram());
        b.setParcelContentsDescription(req.getParcelContentsDescription());
        b.setParcelDeliveryType(req.getParcelDeliveryType());
        b.setParcelPackingPreference(req.getParcelPackingPreference());
        b.setParcelPickupTime(req.getParcelPickupTime());
        b.setParcelDropoffTime(req.getParcelDropoffTime());

        // Cost
        double cost = calculateCost(req);
        b.setParcelServiceCost(cost);

       // b.setParcelPaymentTime(LocalDateTime.now().toString());
        b.setParcelStatus("Payment Pending"); // Initial status

        bookingRepository.save(b);

        Officer_BookingResponse resp = new Officer_BookingResponse();
        resp.setBookingId(bookingId);
        resp.setParcelServiceCost(cost);
        resp.setMessage("Booking Successful! Proceed to payment.");
        return resp;
    }

    // =========================================================
    //  ★ Cost Calculation (Given Formula)
    // =========================================================
//    private BigDecimal calculateCost(BookingRequest r) {
//
//        BigDecimal base = BigDecimal.valueOf(50);
//        BigDecimal weight = BigDecimal.valueOf(0.02)
//                .multiply(BigDecimal.valueOf(r.getParcelWeightInGram()));
//
//        BigDecimal delivery = switch (r.getParcelDeliveryType()) {
//            case "Express" -> BigDecimal.valueOf(80);
//            case "Same-Day" -> BigDecimal.valueOf(150);
//            default -> BigDecimal.valueOf(30);
//        };
//
//        BigDecimal packing = r.getParcelPackingPreference().equalsIgnoreCase("Premium")
//                ? BigDecimal.valueOf(30)
//                : BigDecimal.valueOf(10);
//
//        BigDecimal adminFee = BigDecimal.valueOf(50); // Officer booking → admin fee
//
//        BigDecimal subtotal = base.add(weight).add(delivery).add(packing).add(adminFee);
//
//        return subtotal.multiply(BigDecimal.valueOf(1.05)) // +5% tax
//                .setScale(2);
//    }

    // =========================================================
    //  ★ Officer confirms offline payment
    // =========================================================
//    public Booking confirmPayment(String bookingCode, String paymentId, String transactionId) {
//        Booking b = bookingRepository.findByBookingCode(bookingCode);
//
//        if (b == null) {
//            throw new RuntimeException("Booking not found with code: " + bookingCode);
//        }
//
//        b.setPaymentId(paymentId);
//        b.setTransactionId(transactionId);
//        b.setStatus("Booked");
//
//        return bookingRepository.save(b);
//    }
    
 // =========================================================
//  ★ Officer cancels booking (by BookingId / CustomerId / Username)
// =========================================================
public Officer_CancelResponse cancelBookingAsOfficer(String bookingId, String customerId, String customerName) {

    List<Customer_Parcel_Booking> bookingsToCancel = new ArrayList<>();

    // Priority: bookingId → customerId → username
    if (bookingId != null && !bookingId.trim().isEmpty()) {
        bookingRepository.findOneByBookingId(bookingId)
                .ifPresent(bookingsToCancel::add);
    }

    else if (customerId != null && !customerId.trim().isEmpty()) {
        bookingsToCancel.addAll(bookingRepository.findAllByCustomerId(customerId));
    }

    else if (customerName != null && !customerName.trim().isEmpty()) {
        bookingsToCancel.addAll(bookingRepository.findAllByCustomerName(customerName));
    }

    Officer_CancelResponse response = new Officer_CancelResponse();

    if (bookingsToCancel.isEmpty()) {
        response.setSuccess(false);
        response.setMessage("Booking cancel failed");
        return response;
    }

    List<Officer_CancelResponse.BookingInfo> cancelledList = new ArrayList<>();

    for (Customer_Parcel_Booking booking : bookingsToCancel) {

        String status = booking.getParcelStatus();

        // Officer cannot cancel Delivered / In Transit
        if ("Delivered".equalsIgnoreCase(status) ||
            "In Transit".equalsIgnoreCase(status)) {
            continue;
        }

        // Only cancel Booked
        if ("Booked".equalsIgnoreCase(status)) {
            booking.setParcelStatus("Cancelled");;
            bookingRepository.save(booking);

            cancelledList.add(
                    new Officer_CancelResponse.BookingInfo(
                            booking.getBookingId(),
                            booking.getParcelServiceCost()
                    )
            );
        }
    }

    if (cancelledList.isEmpty()) {
        response.setSuccess(false);
        response.setMessage("Booking cancel failed (no cancellable bookings found)");
        return response;
    }

    response.setSuccess(true);
    response.setMessage("Booking cancelled successfully and Booking Amount will be refunded to the customer account within 5 working days");
    response.setCancelledBookings(cancelledList);

    return response;
}

    
}

