import BookingForm from "./BookingForm";


const BookingPage = (props) => {
    return (
        <>
            <BookingForm availableTimes={props.availableTimes} availableTimesDispatch={props.availableTimesDispatch} submitForm={props.submitForm}/>
        </>
    )
}

export default BookingPage;