import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import BookingForm from './BookingForm';
import { initializeTimes, updateTimes } from './Main';

test('Renders the BookingForm heading', () => {
    render(<BookingForm />);
    const headingElement = screen.getByText("Book Now");
    expect(headingElement).toBeInTheDocument();
})

test('initializeTimes returns correct values', () => {
   const result = initializeTimes();
   expect(result).toEqual(["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]);
})

test('updateTimes returns correct values', () => {
  const result = updateTimes();
  expect(result).toEqual(["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"]);
})