package com.finevision.backend.controller;

import com.finevision.backend.dto.filter.FilterOptionsDto;
import com.finevision.backend.dto.filter.PatientFilterDto;
import com.finevision.backend.dto.request.PatientCreateRequest;
import com.finevision.backend.dto.response.ApiResponse;
import com.finevision.backend.dto.response.PatientResponseDto;
import com.finevision.backend.service.PatientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/patients")
@RequiredArgsConstructor
@Log4j2
public class PatientController {

    private final PatientService patientService;

    @PostMapping
    public ResponseEntity<ApiResponse<Void>> createPatient(
            @Valid @RequestBody PatientCreateRequest request
    ) {
        log.info("POST /api/v1/patients - Received patient creation request");

        patientService.createPatient(request);

        log.info("POST /api/v1/patients - Patient created successfully");

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        ApiResponse.success(
                                "Patient created successfully",
                                null
                        )
                );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<PatientResponseDto>>> filterPatients(
            @ModelAttribute PatientFilterDto filterDTO) {

        log.info("GET /api/v1/patients - Received filter request: {}", filterDTO);

        List<PatientResponseDto> patients =
                patientService.getPatients(filterDTO);

        log.info(
                "GET /api/v1/patients - Successfully fetched {} patients",
                patients.size()
        );

        return ResponseEntity.ok(
                ApiResponse.success("Patients fetched successfully", patients)
        );
    }

    @GetMapping("/filters")
    public ResponseEntity<ApiResponse<FilterOptionsDto>> getPatientFilters() {

        log.info("GET /api/v1/patients/filters - Received request to fetch filter options");

        FilterOptionsDto patientFilters =
                patientService.getPatientFilters();

        log.info("GET /api/v1/patients/filters - Filter options fetched successfully");

        return ResponseEntity.ok(
                ApiResponse.success("Patients fetched successfully", patientFilters)
        );
    }
}