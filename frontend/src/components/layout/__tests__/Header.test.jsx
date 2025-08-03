import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from '../Header';

// Mock the ThemeContext provider
jest.mock('../../../contexts/ThemeContext', () => ({
  useTheme: () => ({ 
    theme: 'light', 
    toggleTheme: jest.fn() 
  })
}));

describe('Header component', () => {
  test('renders logo text', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    
    const logoElement = screen.getByText(/StayHub/i);
    expect(logoElement).toBeInTheDocument();
  });

  test('renders navigation links', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    
    const homeLink = screen.getByText(/Home/i);
    expect(homeLink).toBeInTheDocument();
  });
});
