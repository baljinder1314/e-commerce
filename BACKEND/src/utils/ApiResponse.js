class ApiResponse {
  constructor(statusCode, data, message = "done") {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
  }
}

export default ApiResponse;
