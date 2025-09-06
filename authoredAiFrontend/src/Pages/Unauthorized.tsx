import { Link } from "react-router-dom"

const Unauthorized = () => {
    return (
        <div>
            <h1>🚫 Du har inte behörighet att se denna sida.</h1>
            <Link to={"/articles"}>Go to articles</Link>
        </div>
    )
}

export default Unauthorized
