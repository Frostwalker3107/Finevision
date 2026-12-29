package com.finevision.backend.entity;

import com.finevision.backend.entity.base.AuditEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "patient_ar_readings")
@Getter
@Setter
@NoArgsConstructor
public class PatientArReading extends AuditEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ar_reading_id")
    private Long arReadingId;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id", nullable = false, unique = true)
    private Patient patient;

    @Column(name = "ar_reading_right_eye", columnDefinition = "TEXT")
    private String rightEye;

    @Column(name = "ar_reading_left_eye", columnDefinition = "TEXT")
    private String leftEye;

    @Column(name = "ar_reading_ipd", length = 30)
    private String ipd;
}