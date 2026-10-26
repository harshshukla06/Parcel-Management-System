package com.parcelManagement.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.parcelManagement.repository.Customer_BookingRepository;
import com.parcelManagement.model.Customer_Parcel_Booking;
import com.parcelManagement.bean.Customer_ParcelBookingRequest;
import com.parcelManagement.bean.Customer_BookingResponse;

@Service
public class Customer_BookingServiceImpl implements Customer_BookingService {
    @Autowired
    private Customer_BookingRepository bookingRepository;

    private double calculateServiceCost(Customer_ParcelBookingRequest req) {
        double base = 50;
        double perGram = 0.02 * req.getParcelWeightInGram();
        double delivery = switch (req.getParcelDeliveryType()) {
            case "express" -> 80;
            case "sameday" -> 150;
            default -> 30;
        };
        double packing = "Premium".equalsIgnoreCase(req.getParcelPackingPreference()) ? 30 : 10;
        return Math.round(((base + perGram + delivery + packing) * 1.05) * 100.0) / 100.0;
    }

    @Override
    public Customer_BookingResponse createBooking(Customer_ParcelBookingRequest req) {
        double cost = calculateServiceCost(req);
        Customer_Parcel_Booking booking = new Customer_Parcel_Booking();
        booking.setSenderName(req.getSenderName());
        booking.setSenderAddress(req.getSenderAddress());
        booking.setSenderContact(req.getSenderContact());
        booking.setReceiverName(req.getReceiverName());
        booking.setReceiverAddress(req.getReceiverAddress());
        booking.setReceiverPin(req.getReceiverPin());
        booking.setReceiverMobile(req.getReceiverMobile());
        booking.setParcelWeightInGram(req.getParcelWeightInGram());
        booking.setParcelContentsDescription(req.getParcelContentsDescription());
        booking.setParcelDeliveryType(req.getParcelDeliveryType());
        booking.setParcelPackingPreference(req.getParcelPackingPreference());
        booking.setParcelPickupTime(req.getParcelPickupTime());
        booking.setParcelDropoffTime(req.getParcelDropoffTime());
        booking.setParcelServiceCost(cost);

        // ------- SET CUSTOMER ID HERE -------
        // If your request includes customerId (recommended):
        booking.setCustomerId(req.getCustomerId());
        // If not, replace with however you access it (e.g., session/context)

        String bookingId = "Bk" + (int)(Math.random() * 900000 + 100000);
        booking.setBookingId(bookingId);
        booking.setParcelStatus("Payment Pending");
        booking.setBookingDate(java.time.LocalDate.now().toString());

        Customer_Parcel_Booking saved = bookingRepository.save(booking);

        Customer_BookingResponse resp = new Customer_BookingResponse();
        resp.setBookingId(saved.getBookingId());
        resp.setParcelServiceCost(cost);
        resp.setMessage("Booking Successful! Proceed to payment.");
        return resp;
    }
    
    @Override
    public String cancelBooking(String bookingId) {
        Optional<Customer_Parcel_Booking> optionalBooking = bookingRepository.findOneByBookingId(bookingId);

        if (!optionalBooking.isPresent()) {
            return "Booking cancel failed, incorrect Booking ID";
        }

        Customer_Parcel_Booking booking = optionalBooking.get();

        if (booking.getParcelStatus().equalsIgnoreCase("Delivered")) {
            return "Booking cannot be cancelled because it is already Delivered.";
        }

        booking.setParcelStatus("Cancelled");
        bookingRepository.save(booking);

        return "Booking cancelled successfully. Booking ID: " + bookingId;
    }

    @Override
    public String restoreBooking(String bookingId) {
        Optional<Customer_Parcel_Booking> optionalBooking = bookingRepository.findOneByBookingId(bookingId);

        if (!optionalBooking.isPresent()) {
            return "Restore failed, incorrect Booking ID";
        }

        Customer_Parcel_Booking booking = optionalBooking.get();
        booking.setParcelStatus("Waiting Payment");
        bookingRepository.save(booking);

        return "Booking restored successfully. Booking ID: " + bookingId;
    }

}
