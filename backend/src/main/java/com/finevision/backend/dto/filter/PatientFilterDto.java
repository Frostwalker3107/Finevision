package com.finevision.backend.dto.filter;

import lombok.Data;
import java.time.LocalDate;

@Data
public class PatientFilterDto {

    private String patientName;
    private String gender;
    private LocalDate fromDate;
    private LocalDate toDate;
}