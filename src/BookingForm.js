import { useState } from "react";



const BookingForm = (props) => {
    const occasions = ["", "Birthday", "Anniversary"];
    const [resDate, setResDate] = useState(new Date());
    const [resTime, setResTime] = useState(undefined);
    const [numGuests, setNumGuests] = useState(1);
    const [occasion, setOccasion] = useState('');

    function handleDateChange(e) {

        setResDate(e.target.value);
        props.availableTimesDispatch({type: "dateChanged", payload: resDate});
    }

    function handleSubmit(e) {
        e.preventDefault();

        props.submitForm({
            resDate: resDate,
            resTime: resTime,
            numGuests: numGuests,
            occasion: occasion
        });
        // setResDate(new Date());
        // setResTime(props.availableTimes ? props.availableTimes[0] : undefined);
        // setNumGuests(1);
        // setOccasion('');
        //console.log("Submit");
    }

    return(
        <>

        <div className="form-area gray-section">

            <form onSubmit={handleSubmit}>
                <div style={{display: "flex", flexDirection: "column", gap: "2rem"}}>
                    <h1 className="no-margin">Book Now</h1>
                    <div>
                        <label htmlFor="resDate">Choose date</label>
                        <input type="date" id="resDate" name="resDate" value={resDate} onChange={handleDateChange} required/>
                    </div>
                    <div>
                        <label htmlFor="resTime">Choose time</label>
                        <select id="resTime" onChange={(e) => setResTime(e.target.value)} value={resTime} required>
                            {props.availableTimes.map((t) => <option value={t} key={t}>{t}</option>) }
                        </select>
                    </div>
                    <div>
                        <label htmlFor="numGuests">Number of guests</label>
                        <input type="number" min="1" max="10" step="1" id="num-guests" value={numGuests} onChange={(e) => setNumGuests(e.target.value)} required/>
                    </div>
                    <div>
                        <label htmlFor="occasion">Occasion</label>
                        <select id="occasion" onChange={(e) => setOccasion(e.target.value)} value={occasion}>
                            {occasions.map((o) => <option value={o} key={o}>{o}</option>)}
                        </select>
                    </div>
                    <button className="primary" type="submit">Make your reservation</button>

                </div>


            </form>
        </div>
            
    </>

   )
}

export default BookingForm;