import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { render, screen } from '@testing-library/react';

import StockAlert from './stock-alert';

const storeMocks = vi.hoisted(() => ({
  useStore: vi.fn(),
}));

vi.mock('@libs/zustand', () => ({
  useStore: storeMocks.useStore,
}));

const renderWithRouter = (component: React.ReactNode) => {
  return render(<MemoryRouter>{component}</MemoryRouter>);
};

describe('StockAlert Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the stock alert section with title and view all link', () => {
    storeMocks.useStore.mockReturnValue([]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('Peringatan Stok')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /lihat semua/i })).toBeInTheDocument();
  });

  it('displays no alerts message when there are no items', () => {
    storeMocks.useStore.mockReturnValue([]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('Tidak ada peringatan stok')).toBeInTheDocument();
  });

  it('displays no alerts message when all items have status false', () => {
    storeMocks.useStore.mockReturnValue([
      { id: 1, name: 'Item 1', status: false, stock: 5, minimum_stock: 10 },
      { id: 2, name: 'Item 2', status: false, stock: 2, minimum_stock: 10 },
    ]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('Tidak ada peringatan stok')).toBeInTheDocument();
  });

  it('displays no alerts message when stock is above minimum', () => {
    storeMocks.useStore.mockReturnValue([{ id: 1, name: 'Item 1', status: true, stock: 15, minimum_stock: 10 }]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('Tidak ada peringatan stok')).toBeInTheDocument();
  });

  it('displays alert items when stock equals minimum_stock', () => {
    storeMocks.useStore.mockReturnValue([{ id: 1, name: 'Produk A', status: true, stock: 10, minimum_stock: 10 }]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('Produk A')).toBeInTheDocument();
  });

  it('displays alert items when stock is below minimum_stock', () => {
    storeMocks.useStore.mockReturnValue([{ id: 1, name: 'Produk A', status: true, stock: 5, minimum_stock: 10 }]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('Produk A')).toBeInTheDocument();
  });

  it('displays correct stock quantity for alert items', () => {
    storeMocks.useStore.mockReturnValue([{ id: 1, name: 'Produk A', status: true, stock: 5, minimum_stock: 10 }]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('displays multiple alert items correctly', () => {
    storeMocks.useStore.mockReturnValue([
      { id: 1, name: 'Produk A', status: true, stock: 5, minimum_stock: 10 },
      { id: 2, name: 'Produk B', status: true, stock: 3, minimum_stock: 10 },
    ]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('Produk A')).toBeInTheDocument();
    expect(screen.getByText('Produk B')).toBeInTheDocument();
  });

  it('renders alert items with correct navigation links', () => {
    storeMocks.useStore.mockReturnValue([{ id: 123, name: 'Produk A', status: true, stock: 5, minimum_stock: 10 }]);

    renderWithRouter(<StockAlert />);

    const alertLink = screen.getByRole('link', { name: /produk a/i });
    expect(alertLink).toHaveAttribute('href', '/menu/inventaris-stok/123');
  });

  it('view all link navigates to inventory page', () => {
    storeMocks.useStore.mockReturnValue([]);

    renderWithRouter(<StockAlert />);

    const viewAllLink = screen.getByRole('link', { name: /lihat semua/i });
    expect(viewAllLink).toHaveAttribute('href', '/menu/inventaris-stok');
  });

  it('filters only active items with low stock', () => {
    storeMocks.useStore.mockReturnValue([
      { id: 1, name: 'Active Low', status: true, stock: 5, minimum_stock: 10 },
      { id: 2, name: 'Inactive Low', status: false, stock: 5, minimum_stock: 10 },
      { id: 3, name: 'Active High', status: true, stock: 15, minimum_stock: 10 },
    ]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText('Active Low')).toBeInTheDocument();
    expect(screen.queryByText('Inactive Low')).not.toBeInTheDocument();
    expect(screen.queryByText('Active High')).not.toBeInTheDocument();
  });

  it('displays sisa stok label with correct formatting', () => {
    storeMocks.useStore.mockReturnValue([{ id: 1, name: 'Produk A', status: true, stock: 7, minimum_stock: 10 }]);

    renderWithRouter(<StockAlert />);

    expect(screen.getByText(/sisa stok:/i)).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
  });
});
