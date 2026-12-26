# Common Exception Handling

Finevision uses a centralized exception-handling mechanism through `GlobalExceptionHandler` to maintain consistent API error responses across all application modules.

Application-specific exceptions extend `FineVisionException`, which carries the exception message and corresponding HTTP status.

## 1. Package Structure

```text
common/
├── dto/
│   ├── ApiResponse.java
│   └── ErrorResponse.java
│
└── exception/
    ├── FineVisionException.java
    ├── EntityNotFoundException.java
    └── GlobalExceptionHandler.java
```

## 2. FineVisionException

`FineVisionException` is the base exception for all custom application exceptions.

### Package

`com.finevision.common.exception.FineVisionException`

### Properties

| Property | Type | Description |
|---|---|---|
| message | String | Descriptive exception message. |
| status | HttpStatus | HTTP status associated with the exception. |
| cause | Throwable | Optional underlying exception. |

### Usage

All custom application exceptions must extend `FineVisionException`.

```java
throw new FineVisionException(
    "Unable to complete the requested operation",
    HttpStatus.BAD_REQUEST
);
```

## 3. EntityNotFoundException

`EntityNotFoundException` is used when a requested entity or database record cannot be found.

### Package

`com.finevision.common.exception.EntityNotFoundException`

### HTTP Status

`404 NOT_FOUND`

### Usage

```java
public Client getClient(Long id) {

    return clientRepository.findById(id)
        .orElseThrow(() ->
            new EntityNotFoundException(
                "Client not found with ID: " + id
            )
        );
}
```

The exception automatically inherits the HTTP status from its constructor configuration.

## 4. GlobalExceptionHandler

`GlobalExceptionHandler` uses Spring's `@RestControllerAdvice` to intercept exceptions thrown throughout the application.

### Package

`com.finevision.common.exception.GlobalExceptionHandler`

### Exception Handling

| Exception | HTTP Status | Description |
|---|---|---|
| FineVisionException | Dynamic | Handles all custom application exceptions. |
| MethodArgumentNotValidException | 400 | Request body validation failures. |
| ConstraintViolationException | 400 | Parameter and constraint validation failures. |
| HttpMessageNotReadableException | 400 | Invalid or malformed JSON. |
| MissingServletRequestParameterException | 400 | Required request parameter is missing. |
| HttpRequestMethodNotSupportedException | 405 | Unsupported HTTP method. |
| HttpMediaTypeNotSupportedException | 415 | Unsupported request content type. |
| NoResourceFoundException | 404 | Requested resource or endpoint not found. |
| DataIntegrityViolationException | 409 | Database integrity violations. |
| Exception | 500 | Unexpected application errors. |

### How it works

1. An exception is thrown from the controller, service, or repository layer.
2. Spring forwards the exception to `GlobalExceptionHandler`.
3. Custom exceptions are handled through `FineVisionException`.
4. The HTTP status is retrieved from the exception.
5. The exception message is passed to `ErrorResponse.failure()`.
6. A standardized JSON error response is returned to the frontend.

## 5. Example Frontend Error Response

When an entity is not found:

```json
{
  "timestamp": "2026-12-12T14:30:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Client not found with ID: 123",
  "path": "/api/v1/clients/123",
  "fieldErrors": {}
}
```

When request validation fails:

```json
{
  "timestamp": "2026-12-12T14:30:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/v1/clients",
  "fieldErrors": {
    "name": "Name is required",
    "mobileNumber": "Invalid mobile number"
  }
}
```

## 6. Development Guidelines

- All application-specific custom exceptions must extend `FineVisionException`.
- Define HTTP status codes in custom exception constructors rather than hardcoding them in services.
- Exception messages must be meaningful and suitable for frontend display.
- Use `EntityNotFoundException` whenever a requested entity cannot be found.
- Do not return internal stack traces or database implementation details to the frontend.
- Use `@Slf4j` for exception logging.
- Do not create individual exception handlers for every custom exception unless specialized handling is necessary.
- Use `ErrorResponse.failure()` for all standardized error responses.
- Keep exception handling centralized; avoid repetitive try-catch blocks in controllers.

## 7. Architecture Principle

The service layer is responsible for deciding **what went wrong**, while the global exception handler is responsible for deciding **how the error is returned through the API**.

This separation keeps business logic independent of HTTP response construction and ensures consistent exception handling across all application modules.