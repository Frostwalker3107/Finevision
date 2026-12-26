package com.finevision.backend.common.exception;

import org.springframework.http.HttpStatus;

public class DuplicateResourceException extends FineVisionException {

    public DuplicateResourceException(String message) {
        super(message, HttpStatus.CONFLICT);
    }

    public DuplicateResourceException(String message, Throwable cause) {
        super(message, HttpStatus.CONFLICT, cause);
    }
}