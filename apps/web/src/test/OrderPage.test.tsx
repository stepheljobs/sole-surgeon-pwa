import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { orderRequestSchema } from '@solesurgeon/shared';
import { App } from '../App';
import { apiBaseUrl } from '../lib/api';
import { useOrderStore } from '../store/orderStore';

describe('placeholder order page', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ status: 'ok', airtable: 'reachable' }), { status: 200 })),
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    useOrderStore.setState({ query: '' });
  });

  it('renders the header, banner, search and product list from the string table', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Hello there!' })).toBeInTheDocument();
    expect(screen.getByText('Please fill in this form. Thank you so much')).toBeInTheDocument();
    expect(screen.getByLabelText('SOLE SURGEON')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('ID / Product name')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Product list' })).toBeInTheDocument();
    expect(screen.getByText('Product info')).toBeInTheDocument();
    expect(screen.getByText(/₱\s?499/)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText('Service online')).toBeInTheDocument());
  });

  it('offers the language selector with English selected', () => {
    render(<App />);
    const select = screen.getByRole('combobox', { name: 'Language' });
    expect(select).toHaveValue('en');
  });

  it('writes the search text into the shared order store through React Hook Form', async () => {
    render(<App />);
    await userEvent.type(screen.getByPlaceholderText('ID / Product name'), 'SVC');
    expect(useOrderStore.getState().query).toBe('SVC');
  });

  it('shows a calm status when the API cannot be reached', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('offline');
      }),
    );
    render(<App />);
    await waitFor(() => expect(screen.getByText('Service unavailable')).toBeInTheDocument(), { timeout: 5000 });
  });
});

describe('shared schema in the PWA', () => {
  it('validates a sample order with the same schema the Worker uses', () => {
    const result = orderRequestSchema.safeParse({
      customer: { fullName: 'Paolo Reyes', phone: '0917 123 4567' },
      items: [{ itemId: 'recEssential01', quantity: 2 }],
      turnstileToken: '0.abc',
      idempotencyKey: 'b1c8f0f4-0d1b-4e77-9d41',
    });
    expect(result.success).toBe(true);
  });
});

describe('apiBaseUrl', () => {
  it('uses VITE_API_BASE_URL without a trailing slash and falls back to the local Worker', () => {
    vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com/');
    expect(apiBaseUrl()).toBe('https://api.example.com');
    vi.stubEnv('VITE_API_BASE_URL', '');
    expect(apiBaseUrl()).toBe('http://localhost:8787');
    vi.unstubAllEnvs();
  });
});
