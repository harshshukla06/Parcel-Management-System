package com.parcelManagement.bean;


public class Customer_ProfileResponse {

    private String customerId;
    private String customerName;
    private String email;
    private String mobileNumber;
    private String address;
	public String getCustomerId() {
		return customerId;
	}
	public void setCustomerId(String customerId) {
		this.customerId = customerId;
	}
	public String getCustomerName() {
		return customerName;
	}
	public void setCustomerName(String customerName) {
		this.customerName = customerName;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getmobileNumber() {
		return mobileNumber;
	}
	public void setmobileNumber(String contactNumber) {
		this.mobileNumber = contactNumber;
	}
	public String getAddress() {
		return address;
	}
	public void setAddress(String address) {
		this.address = address;
	}
    
}
