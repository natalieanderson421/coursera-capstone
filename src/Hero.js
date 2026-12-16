import HeroImage from './images/restaurant-food.jpg';

const Hero = () => {
    return (
        <section id="hero">
            <article>
                <h1 className="heading markazi">Little Lemon</h1>
                <h2 className="markazi">Chicago</h2>
                <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
                <button className="primary">Reserve a Table</button>
            </article>
            <img src={HeroImage} alt="Server holding dish" height="300"/>
        </section>
    )
}

export default Hero;