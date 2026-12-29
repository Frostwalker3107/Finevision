package com.finevision.backend.service;

import com.finevision.backend.dto.request.PatientCreateRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.stereotype.Service;

@Service
@Log4j2
@RequiredArgsConstructor
public class PatientService {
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
}
