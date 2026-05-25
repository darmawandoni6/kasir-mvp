import { BrowserRouter } from 'react-router-dom';
import { type Mock, beforeEach, describe, expect, it, vi } from 'vitest';

import httpFetch from '@libs/http-fetch';
import type { UserSchema } from '@repo/utils/schema';
import { render, screen, waitFor } from '@testing-library/react';

import MainWrapper from './main-wrapper';
import type { MenuItem } from './types';

const { mockSetData, mockUseStore } = vi.hoisted(() => ({
  mockSetData: vi.fn(),
  mockUseStore: vi.fn(),
}));

vi.mock('@libs/zustand', () => ({
  useStore: mockUseStore,
}));
vi.mock('./hooks/usePage', () => ({
  default: vi.fn(() => ({
    page: {
      path: '/',
      label: 'Dashboard',
    },
    activePage: vi.fn(),
  })),
}));

vi.mock('./components/header', () => ({
  default: vi.fn(({ page }: { page: MenuItem }) => <div data-testid="header">Header - {page.label}</div>),
}));

vi.mock('./components/footer', () => ({
  default: vi.fn(() => <div data-testid="footer">Footer</div>),
}));

describe('MainWrapper', () => {
  const mockStoreData: UserSchema = {
    email: 'darmawandoni6@gmail.com',
    password: '',
    phone: '',
    store: 'Stores',
    address: 'address',
    note_struct: 'note_struct',
    created_at: '',
    updated_at: '',
  };

  beforeEach(() => {
    vi.clearAllMocks();

    (httpFetch.get as Mock).mockResolvedValue({ data: { data: mockStoreData } });

    mockUseStore.mockImplementation(selector => {
      return selector({
        setData: mockSetData,
      });
    });
  });

  it('should render header, outlet placeholder, and footer', async () => {
    render(
      <BrowserRouter>
        <MainWrapper />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('header')).toBeInTheDocument();
      expect(screen.getByTestId('footer')).toBeInTheDocument();
    });
  });

  it('should pass correct page props to header', async () => {
    render(
      <BrowserRouter>
        <MainWrapper />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText('Header - Dashboard')).toBeInTheDocument();
    });
  });

  it('should fetch data on mount', async () => {
    render(
      <BrowserRouter>
        <MainWrapper />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(httpFetch.get).toHaveBeenCalled();
    });
  });

  it('should set store data after successful fetch', async () => {
    render(
      <BrowserRouter>
        <MainWrapper />
      </BrowserRouter>,
    );

    await waitFor(() => {
      expect(mockSetData).toHaveBeenCalledWith({
        key: 'store',
        value: mockStoreData,
      });
    });
  });
});
