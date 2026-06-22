export type ApiResponse<T> = {
  data: T;
  message?: string;
};

export type NdaFormData = {
  party1Name: string;
  party1Address: string;
  party2Name: string;
  party2Address: string;
  effectiveDate: string;
  governingState: string;
};
