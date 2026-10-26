package com.parcelManagement.service;

import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.model.Payment;
import com.parcelManagement.repository.Customer_BookingRepository;
import com.parcelManagement.repository.PaymentRepository;
import com.parcelManagement.repository.CustomerRepository;
import com.parcelManagement.model.Customer;
import com.parcelManagement.validation.ParcelStatusValidator;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
@Service
public class DeliveryStatusService {

    @Autowired
    private Customer_BookingRepository repo;
    @Autowired
    private PaymentRepository paymentRepo;
    @Autowired
    private CustomerRepository customerRepository;
    
    public Customer_Parcel_Booking getBookingById(String id) {
        Customer_Parcel_Booking booking = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking ID not found"));

        // Ensure bookingDate is populated (some code paths set either bookingDate or dateOfBooking)
        try {
            if ((booking.getBookingDate() == null || booking.getBookingDate().isBlank()) && booking.getDateOfBooking() != null) {
                booking.setBookingDate(booking.getDateOfBooking().toString());
            }
        } catch (Exception ignored) {}

        // If senderContact is missing, try to populate it from the linked Customer record
        try {
            if ((booking.getSenderContact() == null || booking.getSenderContact().isBlank()) && booking.getCustomerId() != null) {
                Customer cust = customerRepository.findByCustomerId(booking.getCustomerId()).orElse(null);
                if (cust != null && cust.getMobileNumber() != null && !cust.getMobileNumber().isBlank()) {
                    booking.setSenderContact(cust.getMobileNumber());
                }
            }
        } catch (Exception ignored) {}

        return booking;
    }

//    public String updateStatus(String bookingId, String newStatus) {
//
//        if (!ParcelStatusValidator.ALLOWED_STATUS.contains(newStatus)) {
//            return "Invalid Status: " + newStatus + 
//                   ". Allowed values are: " + ParcelStatusValidator.ALLOWED_STATUS;
//        }
//
//        Customer_Parcel_Booking booking = getBookingById(bookingId);
//
//        // Admin case: cannot mark as BOOKED without payment
//        if (newStatus.equals("Booked") && !booking.isPaymentDone()) {
//            return "Payment required before marking status as 'Booked'";
//        }
//
//        booking.setParcelStatus(newStatus);
//        repo.save(booking);
//
//        return "Parcel Status updated successfully to: " + newStatus;
//    }
    
    public String updateStatus(String bookingId, String newStatus) {

        // Validate Allowed Status
        if (!ParcelStatusValidator.ALLOWED_STATUS.contains(newStatus)) {
            return "Invalid Status: " + newStatus +
                    ". Allowed values are: " + ParcelStatusValidator.ALLOWED_STATUS;
        }

        Customer_Parcel_Booking booking = getBookingById(bookingId);

        // If status is "Booked", validate payment from Payment table
        if (newStatus.equals("Booked")) {

            Payment payment = paymentRepo.findByBookingId(bookingId)
                    .orElse(null);

            if (payment == null) {
                return "Payment record not found. Please complete payment before marking status as 'Booked'.";
            }

            if (!payment.getStatus().toString().equalsIgnoreCase("Paid")) {
                return "Payment is not completed. Status cannot be updated to 'Booked'.";
            }
        }

        // Update status
        booking.setParcelStatus(newStatus);
        repo.save(booking);

        return "Parcel Status updated successfully to: " + newStatus;
    }

}

