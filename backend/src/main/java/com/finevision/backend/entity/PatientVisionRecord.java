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
@Table(name = "patient_vision_records")
@Getter
@Setter
@NoArgsConstructor
public class PatientVisionRecord extends AuditEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "vision_record_id")
    private Long visionRecordId;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id", nullable = false, unique = true)
    private Patient patient;

    @Column(name = "unaided_right_eye", length = 30)
    private String unaidedRightEye;

    @Column(name = "unaided_left_eye", length = 30)
    private String unaidedLeftEye;

    @Column(name = "aided_right_eye", length = 30)
    private String aidedRightEye;

    @Column(name = "aided_left_eye", length = 30)
    private String aidedLeftEye;

    @Column(name = "pinhole_right_eye", length = 30)
    private String pinholeRightEye;

    @Column(name = "pinhole_left_eye", length = 30)
    private String pinholeLeftEye;
}