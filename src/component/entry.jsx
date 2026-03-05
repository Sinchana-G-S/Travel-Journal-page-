export default function Japan(props){
    return(
        <article className="class">
            <div className="main-image">
                <img src={props.img.src}
                alt={props.img.alt}/>
            </div>
            <div className='info-container'>
                <img className="marker" src="src/location.png"  alt="loco"/>
                <span className="country">{props.countryname}</span>
                <a href={props.href}>view in google maps</a>
                <h2>{props.place}</h2>
                <p className="date">Dates:{props.date}</p>
                <p className="text">{props.text}</p>
            </div>
        </article>

    )
}