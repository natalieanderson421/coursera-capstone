import { useLocation } from "react-router-dom";

const ConfirmedBooking = () => {
    const location = useLocation();
    const submission = location.state || {};
    console.log(submission);

    return (

        <section className="color-section confirmation-page">
            <article className="confirmation-details">
                {submission.resDate ? (<><h1>Booking Confirmed!</h1>

                <span>
                    <h4 className="no-margin">Reservation Date: </h4>
                    <p>{submission.resDate}
                    </p>
                </span>
                <span><h4 className="no-margin">Reservation Time: </h4><p>{submission.resTime}</p></span>
                <span><h4 className="no-margin">Number of guests: </h4><p>{submission.numGuests}</p></span>
                {submission.occasion !== '' && <span><h4 className="no-margin">Occasion: </h4><p>{submission.occasion}</p></span>}</>
            ) : <h1>No booking data</h1>}
                </article>

        </section>

    )

}

export default ConfirmedBooking;