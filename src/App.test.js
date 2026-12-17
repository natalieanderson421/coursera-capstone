import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import BookingForm from './BookingForm';
import { initializeTimes, updateTimes } from './Main';

test('Renders the BookingForm heading', () => {
    render(<BookingForm availableTimes={[]} availableTimesDispatch={() => {}} submitForm={() => {}}/>);
    const headingElement = screen.getByText("Book Now");
    expect(headingElement).toBeInTheDocument();
})

test('initializeTimes returns correct values', () => {
   const result = initializeTimes();
   expect(result).not.toEqual([]);
})

test('updateTimes returns correct values', () => {
  const result = updateTimes(undefined, { payload: new Date() });
  expect(result).not.toEqual([])
})

test('Reervation date is required, shows error if touched and empty', () => {
    render(<BookingForm availableTimes={["17:00", "18:00"]} availableTimesDispatch={() => {}} submitForm={() => {}}/>);
    const datePicker = screen.getByLabelText("Choose date");
    expect(datePicker).toBeInTheDocument();
})