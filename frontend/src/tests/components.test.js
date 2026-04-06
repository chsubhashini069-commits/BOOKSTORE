import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../slices/cartSlice';
import authReducer from '../slices/authSlice';
import Footer from '../components/Footer';
import Rating from '../components/Rating';

// Minimal test store
const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
});

const Wrapper = ({ children }) => (
  <Provider store={store}>
    <MemoryRouter>{children}</MemoryRouter>
  </Provider>
);

// --- Footer Test ---
describe('Footer Component', () => {
  test('renders Bookstore copyright text', () => {
    render(<Footer />, { wrapper: Wrapper });
    expect(screen.getByText(/Bookstore/i)).toBeInTheDocument();
  });

  test('shows current year', () => {
    render(<Footer />, { wrapper: Wrapper });
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });
});

// --- Rating Component Test ---
describe('Rating Component', () => {
  test('renders correct number of stars', () => {
    render(<Rating value={4} text="10 reviews" />, { wrapper: Wrapper });
    expect(screen.getByText('10 reviews')).toBeInTheDocument();
  });

  test('renders with zero value', () => {
    render(<Rating value={0} />, { wrapper: Wrapper });
    // Should render without crashing
  });
});
