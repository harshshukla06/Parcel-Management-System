package com.parcelManagement.validation;

import java.util.List;

public class ParcelStatusValidator {
    public static final List<String> ALLOWED_STATUS = List.of(
            "New",
            "Scheduled",
            "PickedUp",
            "Assigned",
            "Booked",
            "In Transit",
            "Delivered",
            "Cancelled"
    );
}
