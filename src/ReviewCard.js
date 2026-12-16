import star from './images/star.png';

const ReviewCard = (props) => {
    return (
        <article className="testimonial-card white-section">
            {/* <h3>Rating</h3> */}
            <h3>{props.name}</h3>
            { Array.from({length: props.rating}).map((_,i) => <img key={i} src={star} alt="star" index={i} height="20rem"/>)}
            <p>{props.description}</p>
        </article>
    )
}

export default ReviewCard;