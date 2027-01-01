package com.finevision.backend.repository;

import com.finevision.backend.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    @Query("""
        SELECT DISTINCT p.patientName
        FROM Patient p
        WHERE p.deletedOn IS NULL
        ORDER BY p.patientName ASC
        """)
    List<String> findAllPatientNames();
}