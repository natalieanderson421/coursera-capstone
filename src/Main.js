import HomePage from './HomePage';
import BookingPage from './BookingPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const Main = () => {
    return (
        <main>
            
            <Routes> 
                <Route path="/" element={<HomePage/>}></Route>
                <Route path="/booking" element={<BookingPage />}></Route>
            </Routes>
            
        </main>
    )
}

export default Main;