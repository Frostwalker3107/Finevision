
package com.finevision.backend.common.exception;

import lombok.Getter;

import org.springframework.http.HttpStatus;

@Getter
public class FineVisionException extends RuntimeException {

    private final HttpStatus status;

    public FineVisionException(String message, HttpStatus status) {
        super(message);
        this.status = status;
    }

    public FineVisionException(
            String message,
            HttpStatus status,
            Throwable cause) {

        super(message, cause);
        this.status = status;
    }
}
