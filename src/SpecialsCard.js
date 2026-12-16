
const SpecialsCard = (props) => {
    return (
        <article className="gray-section specials-card">
            <img className="specials-card-img" src={props.imageSrc} height="50rem" alt={props.title}/>
            
            <div className="specials-card-content">
                <div className="specials-card-header">
                    <h2>{props.title}</h2>
                    <p className="price-label">{props.price}</p>
                </div>
                <p className="specials-card-description">{props.description}</p>
            </div>
            
        </article>
    )
}

export default SpecialsCard;