// Shared TypeScript types — add domain types here as the app grows
export type ApiResponse<T> = {
  data: T;
  message?: string;
};
