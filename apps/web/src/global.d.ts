/* eslint-disable @typescript-eslint/no-explicit-any */

declare global {
  type AsyncFunction<T, Args extends any[] = []> = (...args: Args) => Promise<T>;

  interface Options<T = string> {
    label: string;
    value: T;
  }
  interface StateAPI<T> {
    data: T;
    isLoading: boolean;
    error: string;
  }
}

export {};
