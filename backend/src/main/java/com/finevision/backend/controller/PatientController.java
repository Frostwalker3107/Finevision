package com.finevision.backend.controller;

import com.finevision.backend.dto.request.PatientCreateRequest;
import com.finevision.backend.dto.response.ApiResponse;
import com.finevision.backend.service.PatientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/patients")
@RequiredArgsConstructor
@Log4j2
public class PatientController {

    private final PatientService patientService;

    public ResponseEntity<ApiResponse<Void>> createPatient(
            @Valid @RequestBody PatientCreateRequest request
    ) {

        patientService.createPatient(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        ApiResponse.success(
                                "Patient created successfully",
                                null
                        )
                );
    }
}
