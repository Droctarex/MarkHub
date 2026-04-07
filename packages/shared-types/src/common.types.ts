// Common types
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  timestamp: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: PaginationMeta;
}

export type ApiError = {
  status: number;
  message: string;
  code: string;
};
