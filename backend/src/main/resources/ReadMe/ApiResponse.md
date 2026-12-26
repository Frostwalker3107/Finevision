# Common API DTOs

Finevision provides standardized API response DTOs to maintain a consistent response structure across all backend modules.

## 1. ApiResponse

`ApiResponse<T>` is used for successful API responses.

### Package

`com.finevision.common.dto.ApiResponse`

### Response Structure

| Field | Type | Description |
|---|---|---|
| success | boolean | Indicates whether the operation succeeded. |
| message | String | Human-readable success message. |
| data | T | Response payload. |
| timestamp | Instant | Response generation timestamp in UTC. |

### Available Factory Methods

#### `success(String message, T data)`

Returns a successful response with a message and data.

```java
return ResponseEntity.ok(
    ApiResponse.success("Client fetched successfully", clientDto)
);
```

#### `success(String message)`

Returns a successful response without a data payload.

```java
return ResponseEntity.ok(
    ApiResponse.success("Client deleted successfully")
);
```

#### `success(T data)`

Returns a successful response with the default message `Operation successful`.

```java
return ResponseEntity.ok(
    ApiResponse.success(clientDto)
);
```

### Example JSON Response

```json
{
  "success": true,
  "message": "Client fetched successfully",
  "data": {
    "id": 123,
    "name": "John Doe"
  },
  "timestamp": "2026-12-12T14:30:00Z"
}
```

---

## 2. ErrorResponse

`ErrorResponse` is used for standardized API error responses.

Error responses are generated centrally through `GlobalExceptionHandler`.

### Package

`com.finevision.common.dto.ErrorResponse`

### Response Structure

| Field | Type | Description |
|---|---|---|
| timestamp | Instant | Error occurrence timestamp in UTC. |
| status | int | HTTP status code. |
| error | String | HTTP status description. |
| message | String | Error description. |
| path | String | API endpoint where the error occurred. |
| fieldErrors | Map<String, String> | Validation errors associated with individual fields. |

### Available Factory Method

#### `failure(int status, String error, String message, String path, Map<String, String> fieldErrors)`

Creates a standardized error response.

**Parameters:**

| Parameter | Description |
|---|---|
| status | HTTP status code. |
| error | HTTP status description. |
| message | Error message. |
| path | Request URI. |
| fieldErrors | Validation errors, or an empty map when not applicable. |

### Example Usage

```java
return ResponseEntity
    .status(HttpStatus.NOT_FOUND)
    .body(
        ErrorResponse.failure(
            404,
            "Not Found",
            "Client not found",
            request.getRequestURI(),
            Map.of()
        )
    );
```

### Example JSON Response

```json
{
  "timestamp": "2026-12-12T14:30:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Client not found",
  "path": "/api/v1/clients/123",
  "fieldErrors": {}
}
```

### Validation Error Example

```java
Map<String, String> fieldErrors = Map.of(
    "name", "Name is required",
    "mobileNumber", "Invalid mobile number"
);
```

Example JSON:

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

---

## 3. Development Guidelines

- Use `ApiResponse.success()` for successful API responses.
- Use `ErrorResponse.failure()` for error responses.
- Avoid manually constructing response DTOs using Lombok builders in controllers.
- Keep API response structures consistent across all modules.
- Error responses should be generated through `GlobalExceptionHandler` rather than handled individually in controllers.
- Use meaningful, user-friendly response messages.
- Use HTTP status codes appropriate to the operation.

## 4. Package Structure

```text
common/
└── dto/
    ├── ApiResponse.java
    └── ErrorResponse.java
```

These DTOs are shared across all application modules and should not contain module-specific business logic.