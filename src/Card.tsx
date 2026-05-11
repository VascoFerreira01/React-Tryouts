import cardPic from './assests/hero.png'

function Card(){

    return (
        <div className = 'text-center'>
            <img src={cardPic}></img>
            <h2>Vasco</h2>
            <p>Coder</p>

        </div>
    );

}

export default Card