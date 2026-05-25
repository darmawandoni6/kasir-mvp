import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AuthAPI } from '@services/auth/api';
import { mockToastError, mockToastSuccess } from '@test/setup';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import Login from '.';

const authMocks = vi.hoisted(() => ({
  login: vi.fn(),
}));

vi.mock('@services/auth/api', () => ({
  AuthAPI: {
    login: authMocks.login,
  },
}));

describe('Login Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the login component correctly', () => {
    render(<Login />);

    expect(screen.getByText('Welcome back')).toBeInTheDocument();
    expect(screen.getByText('Login to your Lite POS')).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  it('shows email validation error when empty', async () => {
    render(<Login />);
    fireEvent.submit(screen.getByText('Login'));
    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
  });

  it('shows password validation error when empty', async () => {
    render(<Login />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } });
    fireEvent.submit(screen.getByText('Login'));

    await waitFor(() => {
      expect(screen.getByText('Password is required')).toBeInTheDocument();
    });
  });

  it('calls Auth.login with correct data on submit', async () => {
    render(<Login />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    await waitFor(() => {
      expect(AuthAPI.login).toHaveBeenCalledWith({ email: 'user@example.com', password: 'password123' });
    });
  });

  it('shows success toast after successful login', async () => {
    authMocks.login.mockResolvedValueOnce({ token: 'token' });

    render(<Login />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    await waitFor(() => {
      expect(mockToastSuccess).toHaveBeenCalledWith('Logged in successfully', expect.anything());
    });
  });

  it('shows error toast on failed login', async () => {
    authMocks.login.mockRejectedValueOnce(new Error('Invalid credentials'));

    render(<Login />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'wrongpassword' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    await waitFor(() => {
      expect(mockToastError).toHaveBeenCalledWith('Invalid credentials', expect.anything());
    });
  });
});
