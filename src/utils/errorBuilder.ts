class ErrorBuilder {
  createFetchError(status: number, statusText: string) {
    return new Error(
      `FetchError: Status code ${status}, Status Text ${statusText}`,
      { cause: { status } }
    );
  }
}

const errorBuilder = new ErrorBuilder();

export default errorBuilder;
