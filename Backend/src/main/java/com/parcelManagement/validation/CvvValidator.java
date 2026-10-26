package com.parcelManagement.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class CvvValidator implements ConstraintValidator<CvvValid, String> {
    @Override public boolean isValid(String v, ConstraintValidatorContext c) {
        return v != null && v.matches("\\d{3,4}");
    }
}