// import { useState } from "react";
import { useFormik, Formik} from 'formik';
import * as Yup from 'yup';
import { useEffect } from 'react';
const BookingForm = (props) => {
    const occasions = ["", "Birthday", "Anniversary"];
    const dispatch = props.availableTimesDispatch;

    const formik = useFormik({
        initialValues: {
            resDate: new Date().toISOString().split("T")[0],
            resTime: props.availableTimes[0] || "",
            numGuests: 1,
            occassion: ''
        },
        onSubmit: (values) => {
            // e.prevent default called in arrow function of form's onSubmit
            props.submitForm(values);
        },
        validationSchema: Yup.object({
            resDate: Yup.date().required("Required"),
            resTime: Yup.string().required("Required"),
            numGuests: Yup.number().min(1, "At least one guest is required").max(10, "We can accomodate a maximum of 10 guests").required("Required"),
        }),
    });
  
    useEffect(() => {
        if (formik.values.resDate) {
            dispatch({ type: 'dateChanged', payload: formik.values.resDate });
        }
    }, [formik.values.resDate, dispatch]);

    return(
        <>

        <div className="form-area gray-section">
            <Formik>
                <form onSubmit={(e) => { e.preventDefault(); formik.handleSubmit() }}>
                    <div style={{display: "flex", flexDirection: "column", gap: "2rem"}}>
                    <h1 className="no-margin">Book Now</h1>
                    <div>
                        <label htmlFor="resDate">Choose date</label>
                        <input aria-label="Select date for booking" type="date" id="resDate" name="resDate" {...formik.getFieldProps("resDate")}/>
                        {Boolean(formik.touched.resDate && formik.errors.resDate) && <p className="error">{formik.errors.resDate}</p>}
                    </div>
                    <div>
                        <label htmlFor="resTime">Choose time</label>
                        <select aria-label="Select time for booking" id="resTime" {...formik.getFieldProps("resTime")}>
                            {props.availableTimes.map((t) => <option value={t} key={t}>{t}</option>) }
                        </select>
                        {Boolean(formik.touched.resTime && formik.errors.resTime) && <p className="error">{formik.errors.resTime}</p>}
                    </div>
                    <div>
                        <label htmlFor="numGuests">Number of guests</label>
                        <input aria-label="Enter number of guests" type="number" min="1" max="10" id="numGuests" {...formik.getFieldProps("numGuests")}/>
                        {Boolean(formik.touched.numGuests && formik.errors.numGuests) && <p className="error">{formik.errors.numGuests}</p>}
                    </div>
                    <div>
                        <label htmlFor="occasion">Occasion</label>
                        <select aria-label="Select occasion for booking" id="occasion" {...formik.getFieldProps("occasion")}>
                            {occasions.map((o) => <option value={o} key={o}>{o}</option>)}
                        </select>
                    </div>
                    <button aria-label="On Click submits form" className="primary" type="submit" disabled={!formik.isValid || formik.isSubmitting}>Make your reservation</button>

                </div>


            </form>
            </Formik>

        </div>

    </>

   )
}

export default BookingForm;