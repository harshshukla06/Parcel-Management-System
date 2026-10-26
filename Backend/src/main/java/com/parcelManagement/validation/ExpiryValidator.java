package com.parcelManagement.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import java.time.YearMonth;

public class ExpiryValidator implements ConstraintValidator<ExpiryValid, String> {
    @Override public boolean isValid(String v, ConstraintValidatorContext c) {
        if (v == null) return false;
        String s=v.trim();
        if (!s.matches("^(0[1-9]|1[0-2])/(\\d{2}|\\d{4})$")) return false;
        String[] p=s.split("/");
        int mm=Integer.parseInt(p[0]);
        int yy=p[1].length()==2 ? 2000+Integer.parseInt(p[1]) : Integer.parseInt(p[1]);
        return !YearMonth.of(yy,mm).isBefore(YearMonth.now());
    }
}