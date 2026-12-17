import HomePage from './HomePage';
import BookingPage from './BookingPage';
import { Route, Routes } from 'react-router-dom'
import { useReducer } from 'react';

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



const Main = () => {
    function initializeTimes() {
        return fetchAPI(new Date());
    }
    function updateTimes(state, action) {
        return fetchAPI(new Date(action.payload));
    }
    const [availableTimes, availableTimesDispatch] = useReducer(updateTimes, initializeTimes());

   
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