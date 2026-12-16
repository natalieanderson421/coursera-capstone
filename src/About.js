import restaurantImg from './images/restaurant.jpg';
// import chefImg from './images/restaurant-chef-B.jpg';

const About = () => {
    return (
        <section id="about">
            <article className="hero-description">
                <h1 className="markazi no-margin">Little Lemon</h1>
                <h2 className="markazi no-margin light-text">Chicago</h2>
                <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
    Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. </p>
            </article>

            <img className="about-image" src={restaurantImg} alt="restaurant"/>

        </section>
    )
}

export default About;