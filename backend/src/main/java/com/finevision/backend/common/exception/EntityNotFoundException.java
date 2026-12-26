
package com.finevision.backend.common.exception;

import org.springframework.http.HttpStatus;

public class EntityNotFoundException extends FineVisionException {

    public EntityNotFoundException(String message) {
        super(message, HttpStatus.NOT_FOUND);
    }

    public EntityNotFoundException(
            String message,
            Throwable cause) {

        super(message, HttpStatus.NOT_FOUND, cause);
    }
}
