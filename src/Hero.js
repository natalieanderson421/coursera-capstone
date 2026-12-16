import HeroImage from './images/restaurant-food.jpg';

const Hero = () => {
    return (
        <section id="hero" className="color-section">
            <article className="hero-description">
                <h1 className="heading markazi no-margin">Little Lemon</h1>
                <h2 className="markazi no-margin">Chicago</h2>
                <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
                <a href="/booking">
                    <button className="primary">Reserve a Table</button>
                </a>
            </article>
            
            
            <img className="hero-image" src={HeroImage} alt="Server holding dish" />
        </section>
    )
}

export default Hero;