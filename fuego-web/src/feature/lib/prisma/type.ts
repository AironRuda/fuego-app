export interface IApiRepository {
  Get: <T>(endpoint: string, params?: Record<string, string>) => Promise<T>;
  Post: <T>(
    endpoint: string,
    data?: any,
    headers?: Record<string, string>,
  ) => Promise<T>;
  Put: <T>(endpoint: string, data?: any) => Promise<T>;
  Delete: <T>(endpoint: string, data?: any) => Promise<T>;
}
