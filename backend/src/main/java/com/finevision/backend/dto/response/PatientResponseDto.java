package com.finevision.backend.dto.response;

import com.finevision.backend.enums.BloodGroup;
import com.finevision.backend.enums.Gender;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class PatientResponseDto {

    private Long patientId;
    private String patientName;
    private Integer age;
    private Gender gender;
    private LocalDate registrationDate;
    private String mobileNo;
    private BloodGroup bloodGroup;

}