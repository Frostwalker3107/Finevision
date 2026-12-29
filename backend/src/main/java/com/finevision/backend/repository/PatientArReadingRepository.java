package com.finevision.backend.repository;

import com.finevision.backend.entity.PatientArReading;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientArReadingRepository
        extends JpaRepository<PatientArReading, Long> {
}