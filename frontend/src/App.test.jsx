import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import api from './services/api.js';

vi.mock('./services/api.js', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn()
  }
}));

test('renders the event discovery page', async () => {
  api.get.mockResolvedValue({ data: [] });
  render(
    <MemoryRouter>
      <AuthProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </AuthProvider>
    </MemoryRouter>
  );
  expect(await screen.findByRole('heading', { name: /make plans worth remembering/i })).toBeInTheDocument();
});

