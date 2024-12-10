class ErrorFactory {
  createFetchError(status: number, statusText: string) {
    return new Error(
      `FetchError: Status code ${status}, Status Text ${statusText}`,
      { cause: { status } }
    );
  }
}

const errorFactory = new ErrorFactory();

export default errorFactory;
