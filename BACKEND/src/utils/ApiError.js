class ApiError extends Error {
  constructor(statusCode, data = null, message = "Error") {
    super();
    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
  }
}

export default ApiError;
