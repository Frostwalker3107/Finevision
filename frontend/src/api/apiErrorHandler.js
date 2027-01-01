
import axios from "axios";

export class ApiError extends Error {
  constructor(message, options = {}) {
    super(message);

    this.name = "ApiError";

    this.code = options?.code;
    this.status = options?.status;
    this.path = options?.path;
    this.timestamp = options?.timestamp;
    this.validationErrors = options?.validationErrors;

    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export const apiErrorHandler = (error) => {
  if (axios.isAxiosError(error)) {
    const response = error.response;

    if (response) {
      const responseData = response.data;

      const isObject =
        responseData !== null &&
        typeof responseData === "object";

      const message =
        isObject && typeof responseData.message === "string"
          ? responseData.message
          : "An unexpected server error occurred.";

      return new ApiError(message, {
        code: error.code,
        status: response.status,
        path: isObject ? responseData.path : undefined,
        timestamp: isObject ? responseData.timestamp : undefined,
        validationErrors:
          isObject && responseData.validationErrors
            ? responseData.validationErrors
            : undefined,
      });
    }

    if (
      error.code === "ECONNABORTED" ||
      error.code === "ETIMEDOUT"
    ) {
      return new ApiError(
        "The server request timed out. Please try again.",
        {
          code: error.code,
        }
      );
    }

    if (
      error.code === "ERR_NETWORK" ||
      !error.response
    ) {
      return new ApiError(
        "Unable to connect to the server. Please check whether the FineVision backend is running.",
        {
          code: error.code || "ERR_NETWORK",
        }
      );
    }

    return new ApiError(
      error.message || "An unexpected network error occurred.",
      {
        code: error.code,
      }
    );
  }

  if (error instanceof ApiError) {
    return error;
  }

  if (error instanceof Error) {
    return new ApiError(error.message);
  }

  return new ApiError("An unexpected error occurred.");
};
