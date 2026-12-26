package com.finevision.backend.common.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.Map;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ErrorResponse {

    @Builder.Default
    private Instant timestamp = Instant.now();

    private int status;

    private String error;

    private String message;

    private String path;

    @Builder.Default
    private Map<String, String> fieldErrors = Map.of();

    public static ErrorResponse failure(
            int status,
            String error,
            String message,
            String path,
            Map<String, String> fieldErrors) {

        return ErrorResponse.builder()
                .timestamp(Instant.now())
                .status(status)
                .error(error)
                .message(message)
                .path(path)
                .fieldErrors(
                        fieldErrors != null ? fieldErrors : Map.of()
                )
                .build();
    }
}
