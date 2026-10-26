package com.parcelManagement.validation;

import jakarta.validation.*;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = CvvValidator.class)
@Target({ ElementType.FIELD })
@Retention(RetentionPolicy.RUNTIME)
public @interface CvvValid {
    String message() default "Invalid CVV";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

//3 digits