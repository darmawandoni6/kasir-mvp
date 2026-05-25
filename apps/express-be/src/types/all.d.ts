export interface ApiResponse<T, M> {
  success: boolean;
  data: T | null;
  message?: string;
  meta?: M;
}
