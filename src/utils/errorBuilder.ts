class ErrorBuilder {
  createFetchError(status: number, statusText: string) {
    return new Error(
      `FetchError: Status code ${status}, Status Text ${statusText}`
    );
  }
}

const errorBuilder = new ErrorBuilder();

export default errorBuilder;
