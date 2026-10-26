package com.parcelManagement.bean;

import java.time.LocalDateTime;

public class Officer_BookingRequest {

	    private String customerId;

	    private String receiverName;
	    private String receiverAddress;
	    private String receiverPin;
	    private String receiverMobile;
	    
	    private String senderName;
	    public String getSenderName() {
			return senderName;
		}
		public void setSenderName(String senderName) {
			this.senderName = senderName;
		}
		public String getSenderAddress() {
			return senderAddress;
		}
		public void setSenderAddress(String senderAddress) {
			this.senderAddress = senderAddress;
		}
		public String getSenderMobile() {
			return senderMobile;
		}
		public void setSenderMobile(String senderMobile) {
			this.senderMobile = senderMobile;
		}
		private String senderAddress;
	    private String senderMobile;

	    private Integer parcelWeightInGram;
	    private String parcelContentsDescription;

	    private String parcelDeliveryType;
	    private String parcelPackingPreference;

	    private String parcelPickupTime;
	    private String parcelDropoffTime;
		public String getCustomerId() {
			return customerId;
		}
		public String getReceiverName() {
			return receiverName;
		}
		public String getReceiverAddress() {
			return receiverAddress;
		}
		public String getReceiverPin() {
			return receiverPin;
		}
		public String getReceiverMobile() {
			return receiverMobile;
		}
		public Integer getParcelWeightInGram() {
			return parcelWeightInGram;
		}
		public String getParcelContentsDescription() {
			return parcelContentsDescription;
		}
		public String getParcelDeliveryType() {
			return parcelDeliveryType;
		}
		public String getParcelPackingPreference() {
			return parcelPackingPreference;
		}
		public String getParcelPickupTime() {
			return parcelPickupTime;
		}
		public String getParcelDropoffTime() {
			return parcelDropoffTime;
		}
		public void setCustomerId(String customerId) {
			this.customerId = customerId;
		}
		public void setReceiverName(String receiverName) {
			this.receiverName = receiverName;
		}
		public void setReceiverAddress(String receiverAddress) {
			this.receiverAddress = receiverAddress;
		}
		public void setReceiverPin(String receiverPin) {
			this.receiverPin = receiverPin;
		}
		public void setReceiverMobile(String receiverMobile) {
			this.receiverMobile = receiverMobile;
		}
		public void setParcelWeightInGram(Integer parcelWeightInGram) {
			this.parcelWeightInGram = parcelWeightInGram;
		}
		public void setParcelContentsDescription(String parcelContentsDescription) {
			this.parcelContentsDescription = parcelContentsDescription;
		}
		public void setParcelDeliveryType(String parcelDeliveryType) {
			this.parcelDeliveryType = parcelDeliveryType;
		}
		public void setParcelPackingPreference(String parcelPackingPreference) {
			this.parcelPackingPreference = parcelPackingPreference;
		}
		public void setParcelPickupTime(String parcelPickupTime) {
			this.parcelPickupTime = parcelPickupTime;
		}
		public void setParcelDropoffTime(String parcelDropoffTime) {
			this.parcelDropoffTime = parcelDropoffTime;
		}

	    // getters & setters
	}
