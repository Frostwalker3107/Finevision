package com.finevision.backend.common.exception;

import org.springframework.http.HttpStatus;

public class OperationNotAllowedException extends FineVisionException {

    public OperationNotAllowedException(String message) {
        super(message, HttpStatus.BAD_REQUEST);
    }

    public OperationNotAllowedException(
            String message,
            Throwable cause) {

        super(message, HttpStatus.BAD_REQUEST, cause);
    }
}