import hamburger from './images/hamburger.svg'
import { useState } from 'react';
const Nav = () => {
    const [isActive, setIsActive] = useState(false);

    function handleButtonClick() {
        setIsActive(prev => !prev);
    }

    return (
        <>
            <button className="nav-button" onClick={handleButtonClick}>
                <img className="button-icon" src={hamburger} alt="hamburger icon" />
                </button>
            <nav className={`nav-bar ${isActive ? "active" : ""}`}>
                
                <ul className="nav-list">
                    <li><a href="/">Home</a></li>
                    <li><a href="/">About</a></li>
                    <li><a href="/">Menu</a></li>
                    <li><a href="/booking">Reservations</a></li>
                    <li><a href="/">Order Online</a></li>
                    <li><a href="/">Login</a></li>
                </ul>
            </nav>
        </>
    )
}

export default Nav;