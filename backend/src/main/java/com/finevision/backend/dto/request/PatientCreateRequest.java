package com.finevision.backend.dto.request;

import com.finevision.backend.enums.Gender;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record PatientCreateRequest(

        // Patient Information
        @NotBlank(message = "Patient name is required")
        @Size(max = 255, message = "Patient name cannot exceed 255 characters")
        String fullName,

        @NotNull(message = "Registration date is required")
        LocalDate registrationDate,

        @Min(value = 0, message = "Age cannot be negative")
        @Max(value = 150, message = "Age cannot exceed 150")
        Integer age,

        @NotNull(message = "Gender is required")
        Gender gender,

        @Size(max = 127, message = "Occupation cannot exceed 127 characters")
        String occupation,

        String chiefComplaints,

        String medicalHistory,

        // Vision Records
        @Valid
        PatientVisionRecordRequest visionRecords,

        // Previous Glass Prescription
        @Valid
        PatientPreviousGlassPrescriptionRequest previousGlassPrescription,

        // Cover Test
        @Valid
        PatientCoverTestRequest coverTest,

        // AR Readings
        @Valid
        PatientArReadingRequest arReadings,

        // Keratometry
        @Valid
        PatientKeratometryRequest keratometry,

        // Slit Lamp Examination
        @Valid
        PatientSlitLampExaminationRequest slitLampExamination,

        // Subjective Refraction
        @Valid
        PatientSubjectiveRefractionRequest subjectiveRefraction

) {

    public record PatientVisionRecordRequest(
            String unaidedRightEye,
            String unaidedLeftEye,
            String aidedRightEye,
            String aidedLeftEye,
            String pinholeRightEye,
            String pinholeLeftEye
    ) {
    }

    public record PatientPreviousGlassPrescriptionRequest(
            String distanceRightEye,
            String distanceLeftEye,
            String nearRightEye,
            String nearLeftEye,
            String typeOfGlass
    ) {
    }

    public record PatientCoverTestRequest(
            String distanceTestFindings,
            String nearTestFindings
    ) {
    }

    public record PatientArReadingRequest(
            String rightEye,
            String leftEye,
            String ipd
    ) {
    }

    public record PatientKeratometryRequest(
            String kOneRightEye,
            String kOneLeftEye,
            String kTwoRightEye,
            String kTwoLeftEye
    ) {
    }

    public record PatientSlitLampExaminationRequest(
            String rightEye,
            String leftEye
    ) {
    }

    public record PatientSubjectiveRefractionRequest(
            String distanceRightEye,
            String distanceLeftEye,
            String nearRightEye,
            String nearLeftEye
    ) {
    }
}