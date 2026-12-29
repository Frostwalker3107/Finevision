package com.finevision.backend.repository;

import com.finevision.backend.entity.PatientKeratometry;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientKeratometryRepository
        extends JpaRepository<PatientKeratometry, Long> {
}