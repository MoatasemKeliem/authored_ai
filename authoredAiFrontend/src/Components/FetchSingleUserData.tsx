import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import "../Style/homePage.css"

const FetchSingleUserData = () => {
    const { user } = useAuth()

    console.log(user?.articles)
    return (
        <div className='page' id='home-page'>
            <div className='title'>
                <h2>Welcome, {user?.name}!</h2>
                <p>You are logged in as {user?.role}</p>
            </div>

            <section className="user-info">
                <h3>This is your articles </h3>
                {
                    user?.articles.length === 0 ? <h4>You have not created any articles</h4> : <div>

                        {user?.articles.map((article) => {
                            return (
                                <div key={article.id} className='info-div'>
                                    <h4>{article.title}</h4>
                                    <Link to={`/single-article/${article.id}`}><button>View article</button></Link>
                                </div>
                            )
                        })}
                    </div>
                }
            </section>
        </div>
    )
}

export default FetchSingleUserData
