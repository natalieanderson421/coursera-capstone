import BookingForm from "./BookingForm";


const BookingPage = (props) => {
    return (
        <>
            <BookingForm availableTimes={props.availableTimes} availableTimesDispatch={props.availableTimesDispatch}/>
        </>
    )
}

export default BookingPage;