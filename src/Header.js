import Nav from './Nav';
import Logo from './images/Logo.svg';

const Header = () => {
    return (
        <header>
            <img src={Logo} alt="Little Lemon logo" height="100rem" width="200rem"/>
            <Nav />
        </header>
    )
}

export default Header;