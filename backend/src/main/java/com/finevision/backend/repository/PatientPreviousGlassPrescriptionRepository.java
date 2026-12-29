package com.finevision.backend.repository;

import com.finevision.backend.entity.PatientPreviousGlassPrescription;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientPreviousGlassPrescriptionRepository
        extends JpaRepository<PatientPreviousGlassPrescription, Long> {
}