import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const BookingForm = (props) => {

    const [resDate, setResDate] = useState(undefined);
    const [resTime, setResTime] = useState(undefined);
    const [numGuests, setNumGuests] = useState(1);
    const [occasion, setOccasion] = useState('');

    function handleDateChange(e) {
        setResDate(e.target.value);
        props.availableTimesDispatch({type: "dateChanged"})
    }

    function onSubmit(e) {
        e.preventDefault();
        // console.log("Submit");
    }

    return(
        <Formik>
            <Form onSubmit={onSubmit}>
                <div>
                    <label htmlFor="res-date">Choose date</label>
                    <Field type="date" id="res-date" onChange={handleDateChange}/>
                </div>
                <div>
                    <label htmlFor="res-time">Choose time</label>
                    <Field as="select" id="res-time" onChange={(e) => setResTime(e.target.value)}>
                        {props.availableTimes.map((t) => <option value={t} key={t}>{t}</option>)}
                    </Field>
                </div>
                <div>
                    <label htmlFor="num-guests">Number of guests</label>
                    <Field type="number" value={numGuests} min="1" max="10" id="num-guests" onChange={(e) => setNumGuests(e.target.value)}/>

                </div>
                <div>
                    <label htmlFor="occasion">Occasion</label>
                    <Field as="select" id="occasion" onChange={(e) => setOccasion(e.target.value)}>
                        <option value=""></option>
                        <option value="Birthday">Birthday</option>
                        <option value="Anniversary">Anniversary</option>
                    </Field>
                </div>

                <button className="primary" type="submit">Make your reservation</button>
            </Form>
        </Formik>
   )
}

export default BookingForm;