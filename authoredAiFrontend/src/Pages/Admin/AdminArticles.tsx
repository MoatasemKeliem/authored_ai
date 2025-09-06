import { useEffect } from 'react'
import useArticle from '../../hooks/useArticle'
import { Link } from 'react-router-dom'
import "../../Style/adminArticle.css"

const AdminArticles = () => {
    const { deleteArticle, getArticles, articles } = useArticle()



    useEffect(() => {
        getArticles()
    }, [])

    console.log(articles)

    return (
        <section id='admin-article-page'>
            <div id='admin-Articles'>
                <h2>All admin articles</h2>
                {
                    articles &&
                    articles.map((article) => {
                        return (
                            <div key={article.id} className='singleArticle'>
                                <h3>{article.title}</h3>
                                <p>{article.content.slice(0, 100)}</p>
                                <p>{article.createdAt.slice(0, 10)}</p>
                                <div id='button-div'>
                                    <Link to={`/single-article/${article.id}`}><button>View Article</button></Link>
                                    <button onClick={() => { deleteArticle(Number(article.id)).then(() => { getArticles() }) }} className='deleteButton'>Delete</button>
                                </div>
                            </div>
                        )
                    })
                }

            </div>
        </section>
    )
}

export default AdminArticles
