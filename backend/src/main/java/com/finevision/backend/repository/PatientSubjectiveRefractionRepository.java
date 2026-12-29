package com.finevision.backend.repository;

import com.finevision.backend.entity.PatientSubjectiveRefraction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientSubjectiveRefractionRepository
        extends JpaRepository<PatientSubjectiveRefraction, Long> {
}