import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./components/Particle', () => () => null);
jest.mock('./components/ScrollToTop', () => () => null);

test('renders the portfolio home heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /i'm ramesh sakhare/i });
  expect(heading).toBeInTheDocument();
});
