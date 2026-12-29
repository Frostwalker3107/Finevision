package com.finevision.backend.repository;

import com.finevision.backend.entity.PatientSlitLampExamination;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientSlitLampExaminationRepository
        extends JpaRepository<PatientSlitLampExamination, Long> {
}