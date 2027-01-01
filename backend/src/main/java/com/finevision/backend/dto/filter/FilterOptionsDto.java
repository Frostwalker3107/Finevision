package com.finevision.backend.dto.filter;

import com.finevision.backend.enums.BloodGroup;
import com.finevision.backend.enums.Gender;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FilterOptionsDto {
    private List<String> patientName;
    private List<Gender> gender;
}
