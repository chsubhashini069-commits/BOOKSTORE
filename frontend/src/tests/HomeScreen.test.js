import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import store from '../store';
import HomeScreen from '../screens/HomeScreen';

// Mocking the hooks from slices
jest.mock('../slices/booksApiSlice', () => ({
  useGetBooksQuery: () => ({
    data: { books: [], pages: 1, page: 1 },
    isLoading: false,
    error: null,
  }),
}));

test('renders Latest Books heading', () => {
  render(
    <Provider store={store}>
      <BrowserRouter>
        <HomeScreen />
      </BrowserRouter>
    </Provider>
  );
  const linkElement = screen.getByText(/Latest Books/i);
  expect(linkElement).toBeInTheDocument();
});
