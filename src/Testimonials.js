import ReviewCard from "./ReviewCard";

const Testimonials = () => {

    const reviews = [
        {name: "Sally", description: "Best bruschetta ever!", rating: 5},
        {name: "John", description: "I love bringing my wife here.", rating: 5},
        {name: "Bob", description: "The service is amazing!", rating: 4,},
        {name: "Jane", description: "This is my favorite restaurant. The Lemon Dessert is delicious!", rating: 5}
    ]
    return (
    <section id="testimonials" className="color-section">
        <h1 className="markazi testimonial-header no-margin">Testimonials</h1>
        <article className="testimonial-grid">
            {reviews.map((review, i) => <ReviewCard key={i} name={review.name} description={review.description} rating={review.rating} />)}

        </article>
    </section>

    )
}


export default Testimonials;