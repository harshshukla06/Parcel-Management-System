package com.parcelManagement.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class CardNumberValidator implements ConstraintValidator<CardNumberValid, String> {
    @Override public boolean isValid(String v, ConstraintValidatorContext c) {
        if (v == null || v.isBlank()) return false;
        String d = v.replaceAll("\\s+", "");
        if (!d.matches("\\d{15,16}")) return false;
        int sum=0; boolean alt=false;
        for (int i=d.length()-1;i>=0;i--){
            int n=d.charAt(i)-'0';
            if (alt){ n*=2; if(n>9) n-=9; }
            sum+=n; alt=!alt;
        }
        return sum%10==0;
    }
}
//5555555555554444