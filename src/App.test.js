import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Test suite for Counter App
describe('Counter App', () => {
  // Test initial render
  test('renders counter app title', () => {
    render(<App />);
    const titleElement = screen.getByText(/Interactive Counter App/i);
    expect(titleElement).toBeInTheDocument();
  });

  // Test initial counter value
  test('displays initial counter value of 0', () => {
    render(<App />);
    const counterElement = screen.getByText('0');
    expect(counterElement).toBeInTheDocument();
  });

  // Test increment functionality
  test('increments counter when increment button is clicked', () => {
    render(<App />);
    const incrementButton = screen.getByText(/➕ Increment/i);
    const counterElement = screen.getByText('0');
    
    fireEvent.click(incrementButton);
    expect(counterElement).toHaveTextContent('1');
  });

  // Test decrement functionality
  test('decrements counter when decrement button is clicked', () => {
    render(<App />);
    const decrementButton = screen.getByText(/➖ Decrement/i);
    const counterElement = screen.getByText('0');
    
    // First increment to 1, then decrement
    const incrementButton = screen.getByText(/➕ Increment/i);
    fireEvent.click(incrementButton);
    fireEvent.click(decrementButton);
    expect(counterElement).toHaveTextContent('0');
  });

  // Test reset functionality
  test('resets counter to 0 when reset button is clicked', () => {
    render(<App />);
    const resetButton = screen.getByText(/🔄 Reset/i);
    const incrementButton = screen.getByText(/➕ Increment/i);
    const counterElement = screen.getByText('0');
    
    // Increment a few times
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    
    // Then reset
    fireEvent.click(resetButton);
    expect(counterElement).toHaveTextContent('0');
  });

  // Test step size functionality
  test('changes step size when input is modified', () => {
    render(<App />);
    const stepSizeInput = screen.getByLabelText(/Step Size:/i);
    const incrementButton = screen.getByText(/➕ Increment/i);
    const counterElement = screen.getByText('0');
    
    // Change step size to 5
    fireEvent.change(stepSizeInput, { target: { value: '5' } });
    
    // Increment and check if it increased by 5
    fireEvent.click(incrementButton);
    expect(counterElement).toHaveTextContent('5');
  });

  // Test negative value toggle
  test('allows negative values when checkbox is checked', () => {
    render(<App />);
    const negativeCheckbox = screen.getByLabelText(/Allow Negative Values/i);
    const decrementButton = screen.getByText(/➖ Decrement/i);
    const counterElement = screen.getByText('0');
    
    // Enable negative values
    fireEvent.click(negativeCheckbox);
    
    // Decrement to go negative
    fireEvent.click(decrementButton);
    expect(counterElement).toHaveTextContent('-1');
  });

  // Test button disablement at bounds
  test('disables increment button at upper bound', () => {
    render(<App />);
    const upperBoundInput = screen.getByLabelText(/Upper Bound:/i);
    const incrementButton = screen.getByText(/➕ Increment/i);
    
    // Set upper bound to 1
    fireEvent.change(upperBoundInput, { target: { value: '1' } });
    
    // Increment to reach bound
    fireEvent.click(incrementButton);
    
    // Button should be disabled
    expect(incrementButton).toBeDisabled();
  });

  // Test settings panel visibility
  test('displays settings panel with all controls', () => {
    render(<App />);
    
    expect(screen.getByText(/⚙️ Settings/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Step Size:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Upper Bound:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Lower Bound:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Allow Negative Values/i)).toBeInTheDocument();
  });

  // Test status information display
  test('displays status information', () => {
    render(<App />);
    
    expect(screen.getByText(/Bounds:/i)).toBeInTheDocument();
    expect(screen.getByText(/Step:/i)).toBeInTheDocument();
    expect(screen.getByText(/Negative Values:/i)).toBeInTheDocument();
  });
});
