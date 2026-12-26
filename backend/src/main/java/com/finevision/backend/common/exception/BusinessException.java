package com.finevision.backend.common.exception;

import org.springframework.http.HttpStatus;

public class BusinessException extends FineVisionException {

    public BusinessException(String message) {
        super(message, HttpStatus.BAD_REQUEST);
    }

    public BusinessException(String message, Throwable cause) {
        super(message, HttpStatus.BAD_REQUEST, cause);
    }
}