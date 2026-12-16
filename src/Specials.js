import SpecialsCard from "./SpecialsCard";
import bruschetta from './images/bruchetta.svg';
import greekSalad from './images/greek salad.jpg';
import lemonDessert from './images/lemon dessert.jpg';

const Specials = () => {

    const specials = [
        {title: "Bruschetta", description:"Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.", imageSrc:bruschetta, price:"$5.99"},
        {title: "Greek Salad", description: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.", imageSrc:greekSalad, price: "$12.99"},
        {title: "Lemon Dessert", description: "This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.", imageSrc:lemonDessert, price: "$5.00"}
    ]
    return (
    <section id="specials">
        <div className="specials-header">
            <h1 className="markazi specials-row1">This week's specials!</h1>
            <button className="primary specials-row1">Online Menu</button>
        </div>
        <article className="specials-grid">
                    {specials.map((s) => <SpecialsCard title={s.title} key={s.title} description={s.description} imageSrc={s.imageSrc} price={s.price}/>)}

        </article>
        
            
            

            
        

    </section>)
}


export default Specials;