import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import BookingsPage from './pages/BookingsPage.jsx';
import api from './services/api.js';

vi.mock('./services/api.js', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn()
  }
}));

beforeEach(() => {
  localStorage.clear();
});

test('opens with the event discovery homepage', async () => {
  api.get.mockResolvedValue({
    data: [{
      _id: 'event-1',
      name: 'Test Concert',
      venue: 'Test Venue',
      category: 'concert',
      date: new Date(Date.now() + 86400000).toISOString(),
      price: 25,
      availableSeats: 10,
      imageUrl: 'https://example.com/concert.jpg'
    }]
  });
  render(
    <MemoryRouter initialEntries={['/']}>
      <AuthProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </AuthProvider>
    </MemoryRouter>
  );

  expect(await screen.findByRole('heading', { name: /find your next great story/i })).toBeInTheDocument();
});

test('renders the event discovery page', async () => {
  localStorage.setItem('gather_auth', JSON.stringify({
    id: 'user-1',
    name: 'Test User',
    email: 'test@example.com',
    role: 'user'
  }));
  api.get.mockResolvedValue({
    data: [{
      _id: 'event-1',
      name: 'Test Concert',
      venue: 'Test Venue',
      category: 'concert',
      date: new Date(Date.now() + 86400000).toISOString(),
      price: 25,
      availableSeats: 10,
      imageUrl: 'https://example.com/concert.jpg'
    }]
  });
  render(
    <MemoryRouter initialEntries={['/discover']}>
      <AuthProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </AuthProvider>
    </MemoryRouter>
  );
  expect(await screen.findByRole('heading', { name: /find your next great story/i })).toBeInTheDocument();
  expect(await screen.findAllByRole('img', { name: 'Test Concert' })).not.toHaveLength(0);
});

test('renders My Bookings without a runtime error', async () => {
  api.get.mockResolvedValue({ data: [] });
  render(
    <ToastProvider>
      <BookingsPage />
    </ToastProvider>
  );
  expect(await screen.findByRole('heading', { name: 'My bookings' })).toBeInTheDocument();
  expect(await screen.findByText('No bookings yet.')).toBeInTheDocument();
});

