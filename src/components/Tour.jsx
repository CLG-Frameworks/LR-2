import {useState} from "react";

const Tour = ({id, image, info, name, price, removeTour}) => {

    const [readMore, setReadMore] = useState(false)

    return (
        <article className="single-tour">
            <img src={image} alt={name}/>
            <footer>
                <div className="tour-info">
                    <h4>
                        {name}
                    </h4>
                    <h4 className="tour-price">
                        {price} $
                    </h4>
                </div>
                <p>
                    {readMore ? info : `${info.substring(0, 200)}...`}
                </p>

                <button type="button" className="info-btn" onClick={() => setReadMore(!readMore)}>
                    {readMore ? "Show less" : "Show More"}
                </button>

                <button type="button" className="remove-btn" onClick={() => removeTour(id)}>
                    Hide tour
                </button>
            </footer>
        </article>
    )
}

export default Tour