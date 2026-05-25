import { vi } from 'vitest';

import '@testing-library/jest-dom';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

export const mockToastSuccess = vi.fn();
export const mockToastError = vi.fn();

vi.mock('sonner', () => {
  return {
    toast: {
      success: mockToastSuccess,
      error: mockToastError,
    },
  };
});

// Mock the http-fetch library
vi.mock('@libs/http-fetch', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
  },
}));
