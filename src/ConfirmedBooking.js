import { useLocation } from "react-router-dom";

const ConfirmedBooking = () => {
    const location = useLocation();
    const submission = location.state;
  

    return (
        <section className="color-section confirmation-page">
            <article className="confirmation-details">
                <h1>Booking Confirmed!</h1>

                <span><h4 className="no-margin">Reservation Date: </h4><p>{submission.resDate}</p></span>
                <span><h4 className="no-margin">Reservation Time: </h4><p>{submission.resTime}</p></span>
                <span><h4 className="no-margin">Number of guests: </h4><p>{submission.numGuests}</p></span>
                {submission.occasion !== '' && <span><h4 className="no-margin">Ocassion: </h4><p>{submission.occasion}</p></span>}
            </article>
            
            {/* <article>
                <h2>All bookings</h2>
                {bookings.map((booking, i) => {
                    return <p key={i}>{booking.resDate} at {booking.resTime} for {booking.numGuests}. {booking.occasion !== '' ? "Occasion: " + booking.occasion : ''}</p>

                }
                )}
            </article> */}
        </section>

    )

}

export default ConfirmedBooking;