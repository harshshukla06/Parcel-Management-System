package com.parcelManagement.validation;

import jakarta.validation.*;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = ExpiryValidator.class)
@Target({ ElementType.FIELD })
@Retention(RetentionPolicy.RUNTIME)
public @interface ExpiryValid {
    String message() default "Invalid or expired card";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

//mm/yys