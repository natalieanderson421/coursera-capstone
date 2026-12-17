import HomePage from './HomePage';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking.js';
import { Route, Routes, useNavigate } from 'react-router-dom'
import { useReducer, useState, useEffect } from 'react';

const seededRandom = function (seed) {
    var m = 2**35 - 31;
    var a = 185852;
    var s = seed % m;
    return function () {
        return (s = s * a % m) / m;
    };
}

const fetchAPI = function(date) {
    let result = [];
    let random = seededRandom(date.getDate());

    for(let i = 17; i <= 23; i++) {
        if(random() < 0.5) {
            result.push(i + ':00');
        }
        if(random() < 0.5) {
            result.push(i + ':30');
        }
    }
    return result;
    
};
const submitAPI = function(formData) {
    return true;
};


const Main = () => {
    const navigate = useNavigate();
    const [availableTimes, availableTimesDispatch] = useReducer(updateTimes, initializeTimes());

    function initializeTimes() {
        return fetchAPI(new Date());
    }
    function updateTimes(state, action) {
        return fetchAPI(new Date(action.payload));
    }
    const [bookings, setBookings] = useState(() => {
    try {
        const saved = localStorage.getItem('little-lemon-bookings');
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error('Failed to parse localStorage:', error);
        return [];
        }
    });

  // 2. Save to localStorage whenever `items` changes
  useEffect(() => {
    try {
      localStorage.setItem('little-lemon-bookings', JSON.stringify(bookings));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }, [bookings]);

  const addBooking = (data) => {
    setBookings([...bookings, data]);
  };


    function submitForm(formData) {
        var result = submitAPI(formData);
        if (result) {
            addBooking(formData);
            
            navigate("/booking-confirm", { state: formData });
        }
    }
   
    return (
        <main>
            <Routes> 
                <Route path="/" element={<HomePage/>}></Route>
                <Route path="/booking" element={<BookingPage availableTimes={availableTimes} availableTimesDispatch={availableTimesDispatch}  submitForm={submitForm}/>}></Route>
                <Route path="/booking-confirm" element={<ConfirmedBooking />} />
            </Routes>
        </main>
    )
}

export default Main;