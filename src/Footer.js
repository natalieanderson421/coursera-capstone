import Logo from './images/Logo.svg';

const Footer = () => {
    return (
        <footer>
            <img src={Logo} alt="logo" height="50rem" width="100rem"/>
            <section>Copyright Little Lemon 2026</section>
            <section>Contact Us</section>
        </footer>
    
    )
}

export default Footer;