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
@Table(name = "patient_previous_glass_prescriptions")
@Getter
@Setter
@NoArgsConstructor
public class PatientPreviousGlassPrescription extends AuditEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "prescription_id")
    private Long prescriptionId;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id", nullable = false, unique = true)
    private Patient patient;

    @Column(name = "distance_right_eye", length = 100)
    private String distanceRightEye;

    @Column(name = "distance_left_eye", length = 100)
    private String distanceLeftEye;

    @Column(name = "near_right_eye", length = 100)
    private String nearRightEye;

    @Column(name = "near_left_eye", length = 100)
    private String nearLeftEye;

    @Column(name = "type_of_glass", length = 30)
    private String typeOfGlass;
}