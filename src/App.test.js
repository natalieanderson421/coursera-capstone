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

test('Reservation date is required, shows error if touched and empty', async () => {
  render(<BookingForm availableTimes={["17:00", "18:00"]} availableTimesDispatch={() => {}} submitForm={() => {}}/>);
  const dateInput = screen.getByLabelText("Choose date");
  fireEvent.change(dateInput, { target: { value: '' } });
  fireEvent.blur(dateInput);
  expect(await screen.findByText(/Required/i)).toBeInTheDocument();
})

test('Reservation time is required, shows error if touched and empty', async () => {
  render(<BookingForm availableTimes={["17:00", "18:00"]} availableTimesDispatch={() => {}} submitForm={() => {}}/>);
  const timeInput = screen.getByLabelText("Choose time");
  fireEvent.change(timeInput, {target: { value : ''} });
  fireEvent.blur(timeInput);
  expect(await screen.findByText(/Required/i)).toBeInTheDocument();
})

test ('Number of guests is required, shows error if touched and empty', async () => {
  render(<BookingForm availableTimes={["17:00", "18:00"]} availableTimesDispatch={() => {}} submitForm={() => {}}/>);
  const guestInput = screen.getByLabelText("Number of guests");
  fireEvent.change(guestInput, {target: { value : '' }});
  fireEvent.blur(guestInput);
  expect(await screen.findByText(/Required/i)).toBeInTheDocument();
})

test ('Number of guests must be at least 1, and at most 10', async () => {
  render(<BookingForm availableTimes={["17:00", "18:00"]} availableTimesDispatch={() => {}} submitForm={() => {}}/>);
  const guestInput = screen.getByLabelText("Number of guests");
  fireEvent.change(guestInput, { target: {value : 0 }});
  fireEvent.blur(guestInput);
  expect(await screen.findByText(/At least one guest is required/i)).toBeInTheDocument();

  fireEvent.change(guestInput, { target: {value : 11 }});
  fireEvent.blur(guestInput);
  expect(await screen.findByText(/We can accomodate a maximum of 10 guests/i)).toBeInTheDocument();

})

test ('Values 1-10 are valid for number of guests', async() => {
  render(<BookingForm availableTimes={["17:00", "18:00"]} availableTimesDispatch={() => {}} submitForm={() => {}}/>);
  const guestInput = screen.getByLabelText("Number of guests");
  fireEvent.change(guestInput, { target: {value : 10 }});
  fireEvent.blur(guestInput);
  expect(await screen.queryByText(/accomodate/i)).not.toBeInTheDocument();
})

test ('Valid input allows submission', async () => {
  render(<BookingForm availableTimes={["17:00", "18:00"]} availableTimesDispatch={() => {}} submitForm={() => {}}/>);
  const dateInput = screen.getByLabelText("Choose date");
  const timeInput = screen.getByLabelText("Choose time");
  const guestInput = screen.getByLabelText("Number of guests");
  const occasionInput = screen.getByLabelText("Occasion");

  fireEvent.change(dateInput, { target : {value : '2026-12-25'}});
  expect(dateInput).toHaveValue('2026-12-25');

  const options = screen.getAllByRole('option');
  fireEvent.change(timeInput, {target: { value : options[0].value} });
  expect(timeInput).toHaveValue(options[0].value);

  fireEvent.change(guestInput, { target: {value : 1 }});
  expect(guestInput).toHaveValue(1);

  fireEvent.change(occasionInput, { target: { value: "Birthday" }});
  expect(occasionInput).toHaveValue("Birthday");

  const submitButton = screen.getByRole('button');
  expect(submitButton).toBeEnabled();
})