import Logo from './images/Logo.svg';

const Footer = () => {
    return (
        <footer>
            <img src={Logo} alt="logo" height="50rem" width="100rem"/>

            <section>
                <h3>Doormat Navigation</h3>
                <p>Home</p>
                <p>About</p>
                <p>Menu</p>
                <p>Reservations</p>
                <p>Order Online</p>
                <p>Login</p>
            </section>

            <section>
                <h3>Contact</h3>
                <p>Address</p>
                <p>Phone Number</p>
                <p>Email</p>
            </section>

            <section>
                <h3>Social Media Links</h3>
                <p>Instagram</p>
                <p>X</p>
                <p>Facebook</p>
            </section>

            <a href="https://www.flaticon.com/free-icons/star" title="star icons">Star icons created by Pixel perfect - Flaticon</a>

        </footer>
    
    )
}

export default Footer;