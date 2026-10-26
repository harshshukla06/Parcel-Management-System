package com.parcelManagement.repository;

import com.parcelManagement.model.Officer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface OfficerRepository extends JpaRepository<Officer, String> {

    Optional<Officer> findByUsername(String username);

    boolean existsByUsername(String username);
}
