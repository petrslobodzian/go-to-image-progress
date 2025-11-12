import { render, screen } from '@testing-library/react';
import App from './App';

test('renders create a new goal heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Create a New Goal/i);
  expect(headingElement).toBeInTheDocument();
});
