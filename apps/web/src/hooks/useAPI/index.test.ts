import { beforeEach, describe, expect, it, vi } from 'vitest';

import { mockToastError } from '@test/setup';
import { act, renderHook, waitFor } from '@testing-library/react';

import useAPI from '.';

const mockAsyncFunction = vi.fn();

describe('useAPI', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it('should return initial state and actions', () => {
    mockAsyncFunction.mockResolvedValue({});
    const defaultState = { message: 'Hello' };
    const { result } = renderHook(() => useAPI({ asyncFn: mockAsyncFunction, defaultState }));

    expect(result.current[0]).toEqual({
      data: defaultState,
      isLoading: false,
      error: '',
    });
    expect(typeof result.current[1].fetchData).toBe('function');
    expect(typeof result.current[1].toastMessage).toBe('function');
  });

  it('should fetch data successfully', async () => {
    const mockResponse = { message: 'Success' };
    mockAsyncFunction.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useAPI({ asyncFn: mockAsyncFunction }));

    act(() => {
      result.current[1].fetchData();
    });

    await waitFor(() =>
      expect(result.current[0]).toEqual({
        data: mockResponse,
        isLoading: false,
        error: '',
      }),
    );
  });

  it('should handle asyncFn throwing error', async () => {
    // Create mock function that rejects
    const mockAsyncFn = vi.fn();
    mockAsyncFn.mockRejectedValue(new Error('API Error'));
    const { result } = renderHook(() => useAPI({ asyncFn: mockAsyncFn }));

    await act(async () => {
      await expect(result.current[1].fetchData()).rejects.toThrow('API Error');
    });
  });
  it('should handle errors and show toast message', async () => {
    const mockAsyncFn = vi.fn();
    mockAsyncFn.mockRejectedValue(new Error('API Error'));

    const { result } = renderHook(() => useAPI({ asyncFn: mockAsyncFn, showError: true }));

    await act(async () => {
      await expect(result.current[1].fetchData()).rejects.toThrow('API Error');
    });
    expect(mockToastError).toHaveBeenCalledWith('API Error', expect.anything());
  });
});
