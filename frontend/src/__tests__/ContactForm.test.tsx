import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ContactForm } from '../components/ContactForm';

describe('ContactForm', () => {
  it('should render form fields', () => {
    const onSubmit = vi.fn();
    render(<ContactForm contact={null} onSubmit={onSubmit} />);

    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/telefone/i)).toBeInTheDocument();
  });

  it('should show validation errors', async () => {
    const onSubmit = vi.fn();
    render(<ContactForm contact={null} onSubmit={onSubmit} />);

    const submitButton = screen.getByText(/criar/i);
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/nome é obrigatório/i)).toBeInTheDocument();
    });
  });
});

