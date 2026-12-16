import star from './images/star.png';

const ReviewCard = (props) => {
    return (
        <div className="testimonial-card white-section">
            <h3 className="review-heading">Rating</h3>
            
            <div className="review-star">
                { Array.from({length: 5}).map((_,i) => <img key={i} src={star} alt="star" index={i} height="20rem"/>)}

            </div>
            <h3 className="review-name">{props.name}</h3>
            
            
            <p className="review-description">{props.description}</p>
        </div>
    )
}

export default ReviewCard;