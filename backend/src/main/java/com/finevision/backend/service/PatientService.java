package com.finevision.backend.service;

import com.finevision.backend.dto.filter.FilterOptionsDto;
import com.finevision.backend.dto.filter.PatientFilterDto;
import com.finevision.backend.dto.request.PatientCreateRequest;
import com.finevision.backend.dto.response.PatientResponseDto;
import com.finevision.backend.enums.BloodGroup;
import com.finevision.backend.enums.Gender;
import com.finevision.backend.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

@Service
@Log4j2
@RequiredArgsConstructor
public class PatientService {
    private final PatientRepository patientRepository;
    public void createPatient(PatientCreateRequest patientCreateRequest){
        // initial log

        // validator method

        //  log here
        // mapper dto to entity

        //  log here
        // save to db

        // final log

    }
    //validator
    // this validator should be like this such as if new sub dto is added i can extend the validations maybe use any better coding concept and yuou may move this to different validator package
    //mapper

    public List<PatientResponseDto> getPatients(PatientFilterDto patientFilterDto) {

        // add logs

        // use specification i am okay with this in different file

        // use mapper

        // return

        return List.of(
                new PatientResponseDto(1L, "Rahul Sharma", 28, Gender.MALE,
                        LocalDate.of(2025, 1, 15), "9876543210", BloodGroup.A_POSITIVE),

                new PatientResponseDto(2L, "Priya Patil", 32, Gender.FEMALE,
                        LocalDate.of(2025, 2, 10), "9876543211", BloodGroup.B_POSITIVE),

                new PatientResponseDto(3L, "Amit Deshmukh", 45, Gender.MALE,
                        LocalDate.of(2025, 3, 5), "9876543212", BloodGroup.O_POSITIVE),

                new PatientResponseDto(4L, "Sneha Kulkarni", 25, Gender.FEMALE,
                        LocalDate.of(2025, 4, 20), "9876543213", BloodGroup.AB_POSITIVE),

                new PatientResponseDto(5L, "Vikram Joshi", 38, Gender.MALE,
                        LocalDate.of(2025, 5, 12), "9876543214", BloodGroup.O_NEGATIVE)
        );
    }

    public FilterOptionsDto getPatientFilters() {

        log.info("Fetching patient filter options");

        List<String> patientNames = patientRepository.findAllPatientNames();

        List<Gender> genders = Arrays.asList(Gender.values());

        FilterOptionsDto filterOptions = FilterOptionsDto.builder()
                .patientName(patientNames)
                .gender(genders)
                .build();

        log.info(
                "Patient filter options fetched successfully. Patient names: {}, Genders: {}",
                patientNames.size(),
                genders.size()
        );

        return filterOptions;
    }
}
