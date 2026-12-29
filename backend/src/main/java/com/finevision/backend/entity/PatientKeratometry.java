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
@Table(name = "patient_keratometry")
@Getter
@Setter
@NoArgsConstructor
public class PatientKeratometry extends AuditEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "keratometry_id")
    private Long keratometryId;

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id", nullable = false, unique = true)
    private Patient patient;

    @Column(name = "k_one_right_eye", length = 100)
    private String kOneRightEye;

    @Column(name = "k_one_left_eye", length = 100)
    private String kOneLeftEye;

    @Column(name = "k_two_right_eye", length = 100)
    private String kTwoRightEye;

    @Column(name = "k_two_left_eye", length = 100)
    private String kTwoLeftEye;
}