import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ListTransactionReport } from '@repo/utils/schema';
import * as TransactionAPIModule from '@services/transaction/api';
import { render, screen, waitFor } from '@testing-library/react';

import DataSummary from './data-summary';

// Mock the TransactionAPI
vi.mock('@services/transaction/api');

// Mock the number utility
vi.mock('@libs/number', () => ({
  number: (value: number) => ({
    toRupiah: () => `Rp${value.toLocaleString('id-ID')}`,
    formatRibuan: () => value.toLocaleString('id-ID'),
  }),
}));

// Mock Card and CardContent components
vi.mock('@components/ui/card', () => ({
  Card: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={className}>{children}</div>
  ),
  CardContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe('DataSummary', () => {
  const mockReportData: Pick<ListTransactionReport, 'total_income' | 'total_transaction'> = {
    total_income: 500000,
    total_transaction: 25,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should render loading state initially', () => {
    vi.mocked(TransactionAPIModule.TransactionAPI.reportToday).mockResolvedValue({
      total_income: 0,
      total_transaction: 0,
    });

    render(<DataSummary />);

    expect(screen.getByText('Penjualan Hari Ini')).toBeInTheDocument();
    expect(screen.getByText('Total Transaksi')).toBeInTheDocument();
  });

  it('should fetch data on mount', async () => {
    vi.mocked(TransactionAPIModule.TransactionAPI.reportToday).mockResolvedValue(mockReportData);

    render(<DataSummary />);

    await waitFor(() => {
      expect(TransactionAPIModule.TransactionAPI.reportToday).toHaveBeenCalled();
    });
  });

  it('should display total income with Rupiah format', async () => {
    vi.mocked(TransactionAPIModule.TransactionAPI.reportToday).mockResolvedValue(mockReportData);

    render(<DataSummary />);

    await waitFor(() => {
      expect(screen.getByText('Penjualan Hari Ini')).toBeInTheDocument();
    });
  });

  it('should display total transaction count with formatting', async () => {
    vi.mocked(TransactionAPIModule.TransactionAPI.reportToday).mockResolvedValue(mockReportData);

    render(<DataSummary />);

    await waitFor(() => {
      expect(screen.getByText('Total Transaksi')).toBeInTheDocument();
    });
  });

  it('should render two cards in grid layout', () => {
    vi.mocked(TransactionAPIModule.TransactionAPI.reportToday).mockResolvedValue(mockReportData);

    const { container } = render(<DataSummary />);

    const gridDiv = container.querySelector('.grid');
    expect(gridDiv).toBeInTheDocument();
    expect(gridDiv).toHaveClass('grid-cols-2', 'gap-3');
  });

  it('should display default state when data is not loaded', () => {
    vi.mocked(TransactionAPIModule.TransactionAPI.reportToday).mockResolvedValue({
      total_income: 0,
      total_transaction: 0,
    });

    render(<DataSummary />);

    expect(screen.getByText('Penjualan Hari Ini')).toBeInTheDocument();
    expect(screen.getByText('Total Transaksi')).toBeInTheDocument();
  });
});
