import Logo from './images/Logo.svg';

const Footer = () => {
    return (
        <section className="gray-section">
            <footer>
                <img src={Logo} alt="logo"/>

                <section>
                    <h3 className="no-margin">Doormat Navigation</h3>
                    <a href="/">Home</a>
                    <a href="/">About</a>
                    <a href="/">Menu</a>
                    <a href="/booking">Reservations</a>
                    <a href="/">Order Online</a>
                    <a href="/">Login</a>
                </section>

                <section>
                    <h3 className="no-margin">Contact</h3>
                    <p className="no-margin">Address</p>
                    <p  className="no-margin">Phone Number</p>
                    <p  className="no-margin">Email</p>
                </section>

                <section>
                    <h3 className="no-margin">Social Media Links</h3>
                    <a href="https://instagram.com">Instagram</a>
                    <a href="https://x.com">X</a>
                    <a href="https://facebook.com">Facebook</a>
                </section>


            </footer>
            <a href="https://www.flaticon.com/free-icons/star" title="star icons" className="attr">Star icons created by Pixel perfect - Flaticon</a>

        </section>
        
    
    )
}

export default Footer;