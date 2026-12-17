import BookingForm from "./BookingForm";


const BookingPage = (props) => {
    return (
        <>
            <h1>Booking Page</h1>
            <BookingForm availableTimes={props.availableTimes} availableTimesDispatch={props.availableTimesDispatch}/>
        </>
    )
}

export default BookingPage;