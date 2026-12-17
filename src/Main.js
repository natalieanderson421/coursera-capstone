import HomePage from './HomePage';
import BookingPage from './BookingPage';
import { Route, Routes } from 'react-router-dom'
import { useReducer } from 'react';

const Main = () => {
    const defaultTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
    const [availableTimes, availableTimesDispatch] = useReducer(updateTimes, initializeTimes());

    function initializeTimes() {
        return defaultTimes;
    }
    function updateTimes(state, action) {
        // console.log(state);
        // console.log(action);
        return defaultTimes;
    }
    return (
        <main>
            <Routes> 
                <Route path="/" element={<HomePage/>}></Route>
                <Route path="/booking" element={<BookingPage availableTimes={availableTimes} availableTimesDispatch={availableTimesDispatch} />}></Route>
            </Routes>
        </main>
    )
}

export default Main;