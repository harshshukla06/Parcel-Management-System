package com.parcelManagement.bean;

import com.parcelManagement.service.AdminService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class AdminDataInitializer implements CommandLineRunner {

    private final AdminService adminService;
    private final Logger logger = LoggerFactory.getLogger(AdminDataInitializer.class);

    public AdminDataInitializer(AdminService adminService) {
        this.adminService = adminService;
    }

    @Override
    public void run(String... args) throws Exception {
        try {
            // Create a default admin if not present. Change credentials as needed.
            String defaultAdmin = "admin";
            String defaultPass = "admin123";
            if (adminService.findByUsername(defaultAdmin).isEmpty()) {
                adminService.createAdmin(defaultAdmin, defaultPass);
                logger.info("Default admin created with username='{}'", defaultAdmin);
            } else {
                logger.info("Admin user '{}' already exists", defaultAdmin);
            }
        } catch (Exception e) {
            logger.error("Error initializing admin data: {}", e.getMessage());
        }
    }
}
