package com.parcelManagement.bean;

import lombok.Data;

@Data
public class Officer_ParcelBookingRequest {

    private Long userId; // sender selected by officer

    // Officer inputs receiver details:
    private String receiverName;
    private String receiverAddress;
    private String receiverPin;
    private String receiverMobile;

    // Officer inputs parcel details:
    private Integer parcelWeightInGram;
    private String parcelContentsDescription;
    private String parcelDeliveryType;
    private String parcelPackingPreference;

    private String parcelPickupTime;
    private String parcelDropoffTime;
	public Long getUserId() {
		return userId;
	}
	public void setUserId(Long userId) {
		this.userId = userId;
	}
	public String getReceiverName() {
		return receiverName;
	}
	public void setReceiverName(String receiverName) {
		this.receiverName = receiverName;
	}
	public String getReceiverAddress() {
		return receiverAddress;
	}
	public void setReceiverAddress(String receiverAddress) {
		this.receiverAddress = receiverAddress;
	}
	public String getReceiverPin() {
		return receiverPin;
	}
	public void setReceiverPin(String receiverPin) {
		this.receiverPin = receiverPin;
	}
	public String getReceiverMobile() {
		return receiverMobile;
	}
	public void setReceiverMobile(String receiverMobile) {
		this.receiverMobile = receiverMobile;
	}
	public Integer getParcelWeightInGram() {
		return parcelWeightInGram;
	}
	public void setParcelWeightInGram(Integer parcelWeightInGram) {
		this.parcelWeightInGram = parcelWeightInGram;
	}
	public String getParcelContentsDescription() {
		return parcelContentsDescription;
	}
	public void setParcelContentsDescription(String parcelContentsDescription) {
		this.parcelContentsDescription = parcelContentsDescription;
	}
	public String getParcelDeliveryType() {
		return parcelDeliveryType;
	}
	public void setParcelDeliveryType(String parcelDeliveryType) {
		this.parcelDeliveryType = parcelDeliveryType;
	}
	public String getParcelPackingPreference() {
		return parcelPackingPreference;
	}
	public void setParcelPackingPreference(String parcelPackingPreference) {
		this.parcelPackingPreference = parcelPackingPreference;
	}
	public String getParcelPickupTime() {
		return parcelPickupTime;
	}
	public void setParcelPickupTime(String parcelPickupTime) {
		this.parcelPickupTime = parcelPickupTime;
	}
	public String getParcelDropoffTime() {
		return parcelDropoffTime;
	}
	public void setParcelDropoffTime(String parcelDropoffTime) {
		this.parcelDropoffTime = parcelDropoffTime;
	}
    
}
