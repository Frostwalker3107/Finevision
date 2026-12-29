package com.finevision.backend.repository;

import com.finevision.backend.entity.PatientVisionRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientVisionRecordRepository
        extends JpaRepository<PatientVisionRecord, Long> {
}