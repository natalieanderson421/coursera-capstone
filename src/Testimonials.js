import ReviewCard from "./ReviewCard";

const Testimonials = () => {

    const reviews = [
        {name: "Sally", description: "Best bruschetta ever!"},
        {name: "John", description: "I love bringing my wife here."},
        {name: "Bob", description: "The service is amazing!"},
        {name: "Jane", description: "This is my favorite restaurant. The Lemon Dessert is delicious!"}
    ]
    return (
    <section id="testimonials" className="color-section">
        <h1 className="markazi testimonial-header">Testimonials</h1>
        <article className="testimonial-card-grid">
            {reviews.map((review, i) => <ReviewCard key={i} name={review.name} description={review.description} />)}

        </article>
    </section>

    )
}


export default Testimonials;