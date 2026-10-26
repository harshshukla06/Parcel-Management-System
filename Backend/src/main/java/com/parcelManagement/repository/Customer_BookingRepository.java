package com.parcelManagement.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.parcelManagement.model.Customer_Parcel_Booking;

public interface Customer_BookingRepository extends JpaRepository<Customer_Parcel_Booking, String> {

	List<Customer_Parcel_Booking> findAllByCustomerId(String customerId);
	
	Customer_Parcel_Booking findByBookingId(String bookingid);
	
	Optional<Customer_Parcel_Booking> findOneByBookingId(String bookingId);

	Optional<Customer_Parcel_Booking> findOneByCustomerId(String customerId);


    // Find bookings by username (join with customer table). Adjust JPQL field names to match your Customer entity
	@Query("SELECT b FROM Customer_Parcel_Booking b JOIN Customer c ON b.customerId = c.customerId WHERE LOWER(c.customerName) = LOWER(:customerName)")
	List<Customer_Parcel_Booking> findAllByCustomerName(@Param("customerName") String customerName);
	Page<Customer_Parcel_Booking> findAllByCustomerIdContainingAndBookingIdContainingAndParcelStatusContaining(
	        String customerId, String bookingId, String status, Pageable pageable
	);

	Page<Customer_Parcel_Booking> findAllByBookingDate(
	        String bookingDate, Pageable pageable);

	


}